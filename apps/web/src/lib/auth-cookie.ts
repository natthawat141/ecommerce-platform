import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import type { ZodType } from 'zod';
import { VendureAuthError } from '@vmi/commerce-client';

export const VMI_AUTH_COOKIE = 'vmi_auth_token';

export async function getAuthTokenFromCookies(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(VMI_AUTH_COOKIE)?.value;
}

function isHttpsRequest(request?: Request): boolean {
  if (!request) return false;
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0]?.trim().toLowerCase() === 'https';
  }
  return request.url.startsWith('https://');
}

export function attachAuthCookie(
  res: NextResponse,
  token: string,
  rememberMe = true,
  request?: Request,
): void {
  res.cookies.set(VMI_AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(request),
    path: '/',
    ...(rememberMe ? { maxAge: 60 * 60 * 24 * 30 } : {}),
  });
}

export function clearAuthCookie(res: NextResponse, request?: Request): void {
  res.cookies.set(VMI_AUTH_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(request),
    path: '/',
    maxAge: 0,
  });
}

export function mapAuthErrorResponse(err: unknown): NextResponse {
  if (err instanceof VendureAuthError) {
    return NextResponse.json(
      { error: err.message, code: err.code },
      { status: err.status },
    );
  }
  return NextResponse.json(
    {
      error: err instanceof Error ? err.message : 'Service temporarily unavailable',
      code: 'SERVICE_UNAVAILABLE',
    },
    { status: 503 },
  );
}

export async function parseRequestBody<T>(
  request: Request,
  schema: ZodType<T>,
): Promise<{ data: T } | { errorResponse: NextResponse }> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return {
      errorResponse: NextResponse.json(
        { error: 'Invalid JSON request body', code: 'VALIDATION_ERROR' },
        { status: 400 },
      ),
    };
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const firstMsg = parsed.error.issues[0]?.message ?? 'Validation failed';
    return {
      errorResponse: NextResponse.json(
        {
          error: firstMsg,
          code: 'VALIDATION_ERROR',
          issues: parsed.error.issues.map(issue => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        },
        { status: 400 },
      ),
    };
  }

  return { data: parsed.data };
}