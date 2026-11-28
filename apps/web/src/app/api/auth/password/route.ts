import { NextResponse } from 'next/server';
import { ChangePasswordSchema } from '@vmi/contracts';
import { updateCustomerPassword } from '@vmi/commerce-client';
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

  const parsed = await parseRequestBody(request, ChangePasswordSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    await updateCustomerPassword(token, {
      currentPassword: parsed.data.currentPassword,
      newPassword: parsed.data.newPassword,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}