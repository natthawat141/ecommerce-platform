import { NextResponse } from 'next/server';
import { RegisterSchema } from '@vmi/contracts';
import { registerCustomer } from '@vmi/commerce-client';
import {
  attachAuthCookie,
  mapAuthErrorResponse,
  parseRequestBody,
} from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const parsed = await parseRequestBody(request, RegisterSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const result = await registerCustomer({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email,
      phoneNumber: parsed.data.phoneNumber,
      password: parsed.data.password,
    });

    const res = NextResponse.json({
      authenticated: Boolean(result.token && result.customer),
      customer: result.customer ?? null,
      requiresVerification: result.requiresVerification,
    });

    if (result.token) {
      attachAuthCookie(res, result.token, true, request);
    }
    return res;
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}