import { NextResponse } from 'next/server';
import { VerifyAccountSchema } from '@vmi/contracts';
import { verifyCustomerEmail } from '@vmi/commerce-client';
import {
  attachAuthCookie,
  mapAuthErrorResponse,
  parseRequestBody,
} from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const parsed = await parseRequestBody(request, VerifyAccountSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const result = await verifyCustomerEmail(
      parsed.data.token,
      parsed.data.password,
    );
    const res = NextResponse.json({
      authenticated: Boolean(result.token && result.customer),
      customer: result.customer ?? null,
    });
    if (result.token) {
      attachAuthCookie(res, result.token, true, request);
    }
    return res;
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}