import { createHmac, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

export const BankWebhookSchema = z.object({
  idempotencyKey: z.string().trim().min(6),
  bankReference: z.string().trim().min(4),
  amountThb: z.number().int().positive(),
  currencyCode: z.literal('THB'),
  payerBankCode: z.string().trim().min(2).max(16).optional(),
  paidAt: z.string().trim().min(8),
});

export type BankWebhookPayload = z.infer<typeof BankWebhookSchema>;

export interface PromptPayQrResult {
  bankReference: string;
  amountThb: number;
  qrPayload: string;
  expiresAt: string;
  signature: string;
}

export interface SettlementRecord {
  idempotencyKey: string;
  bankReference: string;
  amountThb: number;
  currencyCode: 'THB';
  payerBankCode: string;
  paidAt: string;
  settledAt: string;
  status: 'Settled' | 'DuplicateIgnored';
}

const DEFAULT_MERCHANT_TAX_ID = '0105569001924';
const DEFAULT_WEBHOOK_SECRET =
  process.env['BANK_WEBHOOK_SECRET'] ?? 'vmi-dev-bank-webhook-hmac-key';

function formatTlv(tag: string, value: string): string {
  const len = String(value.length).padStart(2, '0');
  return `${tag}${len}${value}`;
}

export function computeCrc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) {
      if (crc & 0x8000) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function generatePromptPayQrPayload(input: {
  reference: string;
  amountThb: number;
  merchantId?: string;
  secret?: string;
}): PromptPayQrResult {
  const merchantId = input.merchantId ?? DEFAULT_MERCHANT_TAX_ID;
  const amountFormatted = input.amountThb.toFixed(2);
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  const merchantAccount =
    formatTlv('00', 'A000000677010112') +
    formatTlv('01', merchantId) +
    formatTlv('02', '01') +
    formatTlv('03', input.reference);

  const additionalData = formatTlv('05', input.reference);

  const body =
    formatTlv('00', '01') +
    formatTlv('01', '12') +
    formatTlv('30', merchantAccount) +
    formatTlv('53', '764') +
    formatTlv('54', amountFormatted) +
    formatTlv('58', 'TH') +
    formatTlv('59', 'VMI WELLNESS') +
    formatTlv('62', additionalData) +
    '6304';

  const qrPayload = `${body}${computeCrc16Ccitt(body)}`;
  const signature = signBankWebhookPayload(
    JSON.stringify({
      idempotencyKey: `idem-${input.reference}`,
      bankReference: input.reference,
      amountThb: input.amountThb,
      currencyCode: 'THB',
      payerBankCode: 'KBANK',
      paidAt: expiresAt,
    }),
    input.secret,
  );

  return {
    bankReference: input.reference,
    amountThb: input.amountThb,
    qrPayload,
    expiresAt,
    signature,
  };
}

export function signBankWebhookPayload(
  rawBody: string,
  secret = DEFAULT_WEBHOOK_SECRET,
): string {
  return createHmac('sha256', secret).update(rawBody).digest('hex');
}

export function verifyBankWebhookSignature(
  rawBody: string,
  signature: string,
  secret = DEFAULT_WEBHOOK_SECRET,
): boolean {
  if (!signature || !/^[a-f0-9]{64}$/i.test(signature.trim())) {
    return false;
  }
  const expected = signBankWebhookPayload(rawBody, secret);
  const a = Buffer.from(signature.trim().toLowerCase(), 'utf8');
  const b = Buffer.from(expected.toLowerCase(), 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

const memoryLedger = new Map<string, SettlementRecord>();

export function recordIdempotentBankSettlement(
  input: BankWebhookPayload,
  ledgerFilePath = process.env['BANK_SETTLEMENT_LEDGER_PATH'],
): SettlementRecord {
  const existingMem = memoryLedger.get(input.idempotencyKey);
  if (existingMem) {
    if (existingMem.amountThb !== input.amountThb) {
      throw new Error(
        `Idempotency conflict: expected ${existingMem.amountThb} THB for ${input.idempotencyKey}`,
      );
    }
    return { ...existingMem, status: 'DuplicateIgnored' };
  }

  let fileLedger: Record<string, SettlementRecord> = {};
  if (ledgerFilePath) {
    try {
      if (fs.existsSync(ledgerFilePath)) {
        fileLedger = JSON.parse(
          fs.readFileSync(ledgerFilePath, 'utf8'),
        ) as Record<string, SettlementRecord>;
        const diskEntry = fileLedger[input.idempotencyKey];
        if (diskEntry) {
          memoryLedger.set(input.idempotencyKey, diskEntry);
          if (diskEntry.amountThb !== input.amountThb) {
            throw new Error(
              `Idempotency conflict: expected ${diskEntry.amountThb} THB for ${input.idempotencyKey}`,
            );
          }
          return { ...diskEntry, status: 'DuplicateIgnored' };
        }
      }
    } catch (err) {
      if (err instanceof Error && err.message.startsWith('Idempotency conflict')) {
        throw err;
      }
    }
  }

  const created: SettlementRecord = {
    idempotencyKey: input.idempotencyKey,
    bankReference: input.bankReference,
    amountThb: input.amountThb,
    currencyCode: input.currencyCode,
    payerBankCode: input.payerBankCode ?? 'PROMPTPAY',
    paidAt: input.paidAt,
    settledAt: new Date().toISOString(),
    status: 'Settled',
  };

  memoryLedger.set(input.idempotencyKey, created);

  if (ledgerFilePath) {
    fs.mkdirSync(path.dirname(ledgerFilePath), { recursive: true });
    fileLedger[input.idempotencyKey] = created;
    fs.writeFileSync(ledgerFilePath, JSON.stringify(fileLedger, null, 2));
  }

  return created;
}

export function clearBankSettlementMemoryLedger(): void {
  memoryLedger.clear();
}
