import { NextResponse } from 'next/server';
import { UpdateProfileSchema } from '@vmi/contracts';
import { updateCustomerProfile } from '@vmi/commerce-client';
import {
  getAuthTokenFromCookies,
  mapAuthErrorResponse,
  parseRequestBody,
} from '@/lib/auth-cookie';

export async function PATCH(request: Request) {
  const token = await getAuthTokenFromCookies();
  if (!token) {
    return NextResponse.json(
      { error: 'Authentication required', code: 'UNAUTHORIZED' },
      { status: 401 },
    );
  }

  const parsed = await parseRequestBody(request, UpdateProfileSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const customer = await updateCustomerProfile(token, parsed.data);
    return NextResponse.json({ customer });
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}