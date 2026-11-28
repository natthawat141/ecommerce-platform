import { NextResponse } from 'next/server';
import { LoginSchema } from '@vmi/contracts';
import { loginCustomer } from '@vmi/commerce-client';
import {
  attachAuthCookie,
  mapAuthErrorResponse,
  parseRequestBody,
} from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const parsed = await parseRequestBody(request, LoginSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const { token, customer } = await loginCustomer(parsed.data);
    const res = NextResponse.json({ authenticated: true, customer });
    attachAuthCookie(res, token, parsed.data.rememberMe, request);
    return res;
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}