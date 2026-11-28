import { NextResponse } from 'next/server';
import { CustomerAddressInputSchema } from '@vmi/contracts';
import { createCustomerAddress } from '@vmi/commerce-client';
import {
  getAuthTokenFromCookies,
  mapAuthErrorResponse,
  parseRequestBody,
} from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const token = await getAuthTokenFromCookies();
  if (!token) {
    return NextResponse.json(
      { error: 'Authentication required', code: 'UNAUTHORIZED' },
      { status: 401 },
    );
  }

  const parsed = await parseRequestBody(request, CustomerAddressInputSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const customer = await createCustomerAddress(token, parsed.data);
    return NextResponse.json({ customer });
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}