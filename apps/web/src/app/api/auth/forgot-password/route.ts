import { NextResponse } from 'next/server';
import { ForgotPasswordSchema } from '@vmi/contracts';
import { requestCustomerPasswordReset } from '@vmi/commerce-client';
import { mapAuthErrorResponse, parseRequestBody } from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const parsed = await parseRequestBody(request, ForgotPasswordSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    await requestCustomerPasswordReset(parsed.data.email);
    return NextResponse.json({ success: true });
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}