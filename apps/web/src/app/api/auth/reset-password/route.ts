import { NextResponse } from 'next/server';
import { ResetPasswordSchema } from '@vmi/contracts';
import { resetCustomerPassword } from '@vmi/commerce-client';
import {
  attachAuthCookie,
  mapAuthErrorResponse,
  parseRequestBody,
} from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const parsed = await parseRequestBody(request, ResetPasswordSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const result = await resetCustomerPassword(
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