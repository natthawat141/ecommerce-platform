import { NextResponse } from 'next/server';
import { fetchActiveCustomer } from '@vmi/commerce-client';
import {
  clearAuthCookie,
  getAuthTokenFromCookies,
  mapAuthErrorResponse,
} from '@/lib/auth-cookie';

export async function GET(request: Request) {
  try {
    const token = await getAuthTokenFromCookies();
    if (!token) {
      return NextResponse.json({ authenticated: false, customer: null });
    }

    const customer = await fetchActiveCustomer(token);
    if (!customer) {
      const res = NextResponse.json({ authenticated: false, customer: null });
      clearAuthCookie(res, request);
      return res;
    }

    return NextResponse.json({ authenticated: true, customer });
  } catch (err) {
    return mapAuthErrorResponse(err);
  }
}