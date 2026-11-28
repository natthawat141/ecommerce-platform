import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generatePromptPayQrPayload } from '@vmi/bank-integration';

const PromptPayRequestSchema = z.object({
  reference: z.string().trim().min(4),
  amountThb: z.number().int().positive(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = PromptPayRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Validation failed' },
      { status: 400 },
    );
  }

  const result = generatePromptPayQrPayload({
    reference: parsed.data.reference,
    amountThb: parsed.data.amountThb,
  });

  return NextResponse.json(result, { status: 200 });
}
