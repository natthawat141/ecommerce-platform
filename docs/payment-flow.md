# VMI — Direct Bank API & PromptPay Payment Flow

เอกสารนี้อธิบายการทำงานของโมดูล [packages/bank-integration/src/index.ts](../packages/bank-integration/src/index.ts) และ API Routes ฝั่ง BFF สำหรับการชำระเงินผ่าน **Thai PromptPay QR** และการรับ **Bank Webhook** แบบ Idempotent

## 1. Sequence Flow

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser (/checkout)
    participant QR as POST /api/payments/promptpay
    participant Bank as Bank / PromptPay Simulator
    participant Hook as POST /api/payments/bank-webhook
    participant Lib as @vmi/bank-integration

    Client->>QR: { reference, amountThb } (Zod validated)
    QR->>Lib: generatePromptPayQrPayload()
    Lib-->>QR: { qrPayload (EMVCo + CRC16), bankReference, expiresAt, signature }
    QR-->>Client: 200 OK (QR payload + HMAC signature)

    Bank->>Hook: POST raw JSON + x-vmi-bank-signature (HMAC-SHA256)
    Hook->>Lib: verifyBankWebhookSignature(rawBody, signature)
    alt Invalid or tampered signature
        Hook-->>Bank: 401 Unauthorized
    else Valid signature
        Hook->>Lib: recordIdempotentBankSettlement(payload)
        alt First settlement for idempotencyKey
            Lib-->>Hook: { status: "Settled" }
            Hook-->>Bank: 200 OK
        else Duplicate callback (same idempotencyKey & amount)
            Lib-->>Hook: { status: "DuplicateIgnored" }
            Hook-->>Bank: 200 OK
        else Amount mismatch on existing key
            Hook-->>Bank: 409 Conflict
        end
    end
```

## 2. Security & Reliability Controls

1. **EMVCo PromptPay Payload + CRC16-CCITT (`0x1021`)**: `generatePromptPayQrPayload` builds TLV tags (`00`, `01`, `30`, `53=764`, `54`, `58=TH`, `59=VMI WELLNESS`, `62`, `6304`) with valid 4-hex CRC16 checksum.
2. **HMAC-SHA256 Timing-Safe Verification**: `verifyBankWebhookSignature` validates hex format (64 chars) and compares digests with `crypto.timingSafeEqual` against `BANK_WEBHOOK_SECRET`.
3. **Idempotent Settlement Ledger**: `recordIdempotentBankSettlement` keys settlements by `idempotencyKey` (both in-memory and optional `BANK_SETTLEMENT_LEDGER_PATH` JSON ledger). Replayed webhooks return `DuplicateIgnored` (`200`), and mismatched amounts throw an idempotency conflict (`409`).
4. **Endpoints**:
   - `POST /api/payments/promptpay` — [apps/web/src/app/api/payments/promptpay/route.ts](../apps/web/src/app/api/payments/promptpay/route.ts)
   - `POST /api/payments/bank-webhook` — [apps/web/src/app/api/payments/bank-webhook/route.ts](../apps/web/src/app/api/payments/bank-webhook/route.ts)
5. **Unit Tests**: [apps/web/src/__tests__/bank-integration.test.ts](../apps/web/src/__tests__/bank-integration.test.ts)
