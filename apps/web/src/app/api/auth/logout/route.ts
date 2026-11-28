import { NextResponse } from 'next/server';
import { logoutCustomer } from '@vmi/commerce-client';
import { clearAuthCookie, getAuthTokenFromCookies } from '@/lib/auth-cookie';

export async function POST(request: Request) {
  const token = await getAuthTokenFromCookies();
  if (token) {
    await logoutCustomer(token);
  }
  const res = NextResponse.json({ success: true });
  clearAuthCookie(res, request);
  return res;
}