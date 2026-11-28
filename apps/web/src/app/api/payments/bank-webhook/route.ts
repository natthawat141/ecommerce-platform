import { NextResponse } from 'next/server';
import {
  BankWebhookSchema,
  recordIdempotentBankSettlement,
  verifyBankWebhookSignature,
} from '@vmi/bank-integration';

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get('x-vmi-bank-signature') ?? '';

  if (!verifyBankWebhookSignature(rawBody, signature)) {
    return NextResponse.json(
      { error: 'Invalid webhook HMAC signature', code: 'INVALID_SIGNATURE' },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON webhook body' }, { status: 400 });
  }

  const parsed = BankWebhookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Webhook validation failed' },
      { status: 400 },
    );
  }

  try {
    const settlement = recordIdempotentBankSettlement(parsed.data);
    return NextResponse.json({ settlement }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Idempotency conflict',
        code: 'IDEMPOTENCY_CONFLICT',
      },
      { status: 409 },
    );
  }
}
