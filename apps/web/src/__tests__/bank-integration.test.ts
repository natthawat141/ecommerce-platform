import { describe, expect, it } from 'vitest';
import {
  clearBankSettlementMemoryLedger,
  computeCrc16Ccitt,
  generatePromptPayQrPayload,
  recordIdempotentBankSettlement,
  signBankWebhookPayload,
  verifyBankWebhookSignature,
} from '@vmi/bank-integration';

describe('VMI Bank Integration & PromptPay Idempotency', () => {
  it('generates valid EMVCo PromptPay payload with matching CRC16-CCITT checksum', () => {
    const qr = generatePromptPayQrPayload({
      reference: 'VMI-QR-580088',
      amountThb: 5800,
    });
    expect(qr.qrPayload).toContain('VMI WELLNESS');
    expect(qr.qrPayload).toContain('5800.00');
    const bodyWithoutCrc = qr.qrPayload.slice(0, -4);
    const crc = qr.qrPayload.slice(-4);
    expect(crc).toBe(computeCrc16Ccitt(bodyWithoutCrc));
  });

  it('verifies valid HMAC-SHA256 bank signatures and rejects tampered payloads', () => {
    const raw = JSON.stringify({
      idempotencyKey: 'idem-VMI-1',
      bankReference: 'VMI-1',
      amountThb: 5800,
      currencyCode: 'THB',
      paidAt: '2026-11-28T13:00:00.000Z',
    });
    const sig = signBankWebhookPayload(raw, 'test-secret');
    expect(verifyBankWebhookSignature(raw, sig, 'test-secret')).toBe(true);
    expect(verifyBankWebhookSignature(raw.replace('5800', '1'), sig, 'test-secret')).toBe(false);
    expect(verifyBankWebhookSignature(raw, 'bad-sig', 'test-secret')).toBe(false);
  });

  it('enforces webhook idempotency and rejects mismatched replay amounts', () => {
    clearBankSettlementMemoryLedger();
    const first = recordIdempotentBankSettlement({
      idempotencyKey: 'idem-VMI-9001',
      bankReference: 'VMI-9001',
      amountThb: 5800,
      currencyCode: 'THB',
      payerBankCode: 'KBANK',
      paidAt: '2026-11-28T13:00:00.000Z',
    });
    expect(first.status).toBe('Settled');

    const replay = recordIdempotentBankSettlement({
      idempotencyKey: 'idem-VMI-9001',
      bankReference: 'VMI-9001',
      amountThb: 5800,
      currencyCode: 'THB',
      payerBankCode: 'KBANK',
      paidAt: '2026-11-28T13:00:00.000Z',
    });
    expect(replay.status).toBe('DuplicateIgnored');

    expect(() =>
      recordIdempotentBankSettlement({
        idempotencyKey: 'idem-VMI-9001',
        bankReference: 'VMI-9001',
        amountThb: 100,
        currencyCode: 'THB',
        payerBankCode: 'KBANK',
        paidAt: '2026-11-28T13:00:00.000Z',
      }),
    ).toThrow(/Idempotency conflict/);
  });
});
