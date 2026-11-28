import { NextResponse } from 'next/server';
import { deleteCustomerAddress } from '@vmi/commerce-client';
import { getAuthTokenFromCookies, mapAuthErrorResponse } from '@/lib/auth-cookie';

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const token = await getAuthTokenFromCookies();
  if (!token) {
    return NextResponse.json(
      { error: 'Authentication required', code: 'UNAUTHORIZED' },
      { status: 401 },
    );
  }

  try {
    const { id } = await context.params;
    const customer = await deleteCustomerAddress(token, id);
    return NextResponse.json({ customer });
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}