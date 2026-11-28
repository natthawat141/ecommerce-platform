import { NextResponse } from 'next/server';
import { CheckoutSchema } from '@vmi/contracts';
import { submitOrderToCommerce } from '@vmi/commerce-client';
import { getAuthTokenFromCookies } from '@/lib/auth-cookie';

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = CheckoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          issues: parsed.error.issues.map(issue => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }

    const authToken = await getAuthTokenFromCookies();
    const confirmation = await submitOrderToCommerce(parsed.data, authToken);
    return NextResponse.json({ order: confirmation }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body' },
      { status: 400 },
    );
  }
}
