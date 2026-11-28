'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Loader2,
  MapPin,
  Package,
  Plus,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import type { CustomerProfile } from '@vmi/contracts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/features/auth/auth-context';
import { formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';
import { cn } from '@/lib/utils';

type AuthViewMode = 'login' | 'register' | 'forgot' | 'reset' | 'verify';
type MemberTab = 'orders' | 'profile' | 'security';
type CountryCode = 'TH' | 'SG' | 'CH' | 'JP' | 'GB';

function AccountPortalFallback() {
  return (
    <section className="flex min-h-[calc(100vh-110px)] items-center justify-center bg-[#f7f7f7] py-16">
      <Loader2 className="size-7 animate-spin text-primary" aria-label="Loading" />
    </section>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<AccountPortalFallback />}>
      <AccountPortalController />
    </Suspense>
  );
}

function AccountPortalController() {
  const searchParams = useSearchParams();
  const action = searchParams.get('action');
  const token = searchParams.get('token') ?? '';

  const initialMode: AuthViewMode =
    action === 'reset'
      ? 'reset'
      : action === 'verify'
        ? 'verify'
        : action === 'register'
          ? 'register'
          : 'login';

  const { customer, loading } = useAuth();

  if (loading) {
    return <AccountPortalFallback />;
  }

  if (customer) {
    return <AuthenticatedMemberPortal key={customer.id} customer={customer} />;
  }

  return (
    <GuestAuthPortal
      key={`${initialMode}:${token}`}
      initialMode={initialMode}
      initialToken={token}
    />
  );
}

function GuestAuthPortal({
  initialMode,
  initialToken,
}: {
  initialMode: AuthViewMode;
  initialToken: string;
}) {
  const { locale, t } = useI18n();
  const { login, register, requestPasswordReset, resetPassword, verifyAccount } =
    useAuth();

  const [mode, setMode] = useState<AuthViewMode>(initialMode);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState<string | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Register form state
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirmPass, setRegConfirmPass] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);

  // Forgot / Reset / Verify state
  const [forgotEmail, setForgotEmail] = useState('');
  const [actionToken, setActionToken] = useState(initialToken);
  const [resetPass, setResetPass] = useState('');
  const [resetConfirmPass, setResetConfirmPass] = useState('');

  const benefitIcons = [Clock, Zap, Sparkles, Package, Award];

  const switchMode = (nextMode: AuthViewMode) => {
    setFormError(null);
    setFormNotice(null);
    setMode(nextMode);
  };

  const headingByMode: Record<AuthViewMode, string> = {
    login: t.account.loginHeading,
    register: t.account.registerHeading,
    forgot: t.account.forgotHeading,
    reset: t.account.resetHeading,
    verify: t.account.verifyHeading,
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);
    setSubmitting(true);

    const res = await login({
      email: loginEmail.trim(),
      password: loginPass,
      rememberMe,
    });

    setSubmitting(false);
    if (!res.ok) {
      setFormError(
        res.error ??
          (locale === 'th' ? 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' : 'Invalid email address or password.'),
      );
      if (res.code === 'NOT_VERIFIED') {
        setMode('verify');
      }
      return;
    }

    toast.success(
      locale === 'th' ? 'เข้าสู่ระบบ VMI สำเร็จ' : 'Signed in to VMI Customer Portal',
    );
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);

    if (regPass.length < 8) {
      setFormError(
        locale === 'th'
          ? 'รหัสผ่านต้องมีความยาวอย่างน้อย 8 ตัวอักษร'
          : 'Password must be at least 8 characters.',
      );
      return;
    }
    if (regPass !== regConfirmPass) {
      setFormError(
        locale === 'th'
          ? 'รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน'
          : 'Passwords do not match.',
      );
      return;
    }

    setSubmitting(true);
    const res = await register({
      firstName: regFirstName.trim(),
      lastName: regLastName.trim(),
      email: regEmail.trim(),
      phoneNumber: regPhone.trim() || undefined,
      password: regPass,
      confirmPassword: regConfirmPass,
    });
    setSubmitting(false);

    if (!res.ok) {
      setFormError(
        res.error ??
          (locale === 'th'
            ? 'ไม่สามารถสร้างบัญชีได้ กรุณาตรวจสอบข้อมูลอีกครั้ง'
            : 'Unable to create account. Please check your details.'),
      );
      return;
    }

    if (res.requiresVerification) {
      setFormNotice(t.account.verificationPendingDesc);
      setMode('verify');
      return;
    }

    toast.success(
      locale === 'th' ? 'สร้างบัญชีสมาชิกเรียบร้อยแล้ว' : 'Your VMI account has been created.',
    );
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);
    setSubmitting(true);

    const res = await requestPasswordReset(forgotEmail.trim());
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error ?? 'Unable to request password reset');
      return;
    }
    setFormNotice(t.account.resetSentNotice);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);

    if (resetPass !== resetConfirmPass) {
      setFormError(
        locale === 'th' ? 'รหัสผ่านไม่ตรงกัน' : 'Passwords do not match.',
      );
      return;
    }

    setSubmitting(true);
    const res = await resetPassword({
      token: actionToken.trim(),
      password: resetPass,
      confirmPassword: resetConfirmPass,
    });
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error ?? 'Unable to reset password');
      return;
    }
    toast.success(t.account.passwordUpdated);
  };

  const handleVerifyAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);
    setSubmitting(true);

    const res = await verifyAccount(actionToken.trim());
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error ?? 'Invalid or expired verification token');
      return;
    }
    toast.success(
      locale === 'th' ? 'ยืนยันบัญชีเรียบร้อยแล้ว' : 'Account verified successfully.',
    );
  };

  return (
    <section className="min-h-[calc(100vh-110px)] bg-[#f7f7f7] py-14 pb-24">
      <div className="vmi-wrapper flex flex-col items-center">
        <div className="mb-10 flex flex-col items-center gap-2.5 text-center">
          <span className="text-label-luxury text-primary/65">{t.account.eyebrow}</span>
          <h1 className="font-serif-display text-4xl font-semibold tracking-[-0.01em] text-primary sm:text-[42px]">
            {headingByMode[mode]}
          </h1>
          <p className="max-w-lg text-[13px] text-[#5c6066]">
            {t.account.loginSubtitle}
          </p>
        </div>

        <div className="w-full max-w-[840px]">
          <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
            {/* Left Card: Member Benefits */}
            <div className="flex flex-col justify-between border border-[#e5e8eb] bg-white p-8 sm:p-10">
              <div className="flex flex-col gap-4">
                <h2 className="text-[14.5px] font-bold text-primary">
                  {mode === 'login' ? t.account.noAccountTitle : t.account.alreadyAccountTitle}
                </h2>
                <p className="text-[12.5px] leading-relaxed text-[#5c6066]">
                  {t.account.noAccountDesc}
                </p>

                <ul className="mt-2 flex flex-col gap-4">
                  {t.account.benefits.map((benefit, idx) => {
                    const Icon = benefitIcons[idx] ?? CheckCircle2;
                    return (
                      <li key={benefit} className="flex items-start gap-3.5 text-[12.5px] leading-snug text-foreground">
                        <Icon className="mt-0.5 size-4 shrink-0 text-primary stroke-[1.4]" />
                        <span>{benefit}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-8">
                <Button
                  type="button"
                  variant={mode === 'login' ? 'default' : 'outline'}
                  onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                  className="h-12 w-full text-[12.5px] font-semibold"
                >
                  {mode === 'login'
                    ? t.account.createAccountCta
                    : t.account.haveAccountAlready}
                </Button>
              </div>
            </div>

            {/* Right Card: Real Authentication Forms */}
            <div className="flex flex-col justify-between border border-[#e5e8eb] bg-white p-8 sm:p-10">
              {formError && (
                <div
                  role="alert"
                  className="mb-5 border border-[#c53030]/40 bg-[#fff5f5] px-4 py-3 text-xs leading-relaxed text-[#9b2c2c]"
                >
                  {formError}
                </div>
              )}

              {formNotice && (
                <div
                  role="status"
                  className="mb-5 border border-primary/25 bg-[#f4f7f9] px-4 py-3 text-xs leading-relaxed text-primary"
                >
                  {formNotice}
                </div>
              )}

              {mode === 'login' && (
                <form onSubmit={handleSignIn} className="flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-col gap-5">
                    <h2 className="text-[14.5px] font-bold text-primary">
                      {t.account.alreadyAccountTitle}
                    </h2>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="loginEmail" className="text-[11.5px] text-[#5c6066]">
                        {t.checkout.email} *
                      </Label>
                      <Input
                        id="loginEmail"
                        type="email"
                        autoComplete="email"
                        required
                        value={loginEmail}
                        onChange={e => setLoginEmail(e.target.value)}
                        className="h-12 border-[#dcdcdc] bg-white px-4 text-[13px]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="loginPass" className="text-[11.5px] text-[#5c6066]">
                        {t.account.passwordLabel} *
                      </Label>
                      <div className="relative flex items-center">
                        <Input
                          id="loginPass"
                          type={showLoginPass ? 'text' : 'password'}
                          autoComplete="current-password"
                          required
                          value={loginPass}
                          onChange={e => setLoginPass(e.target.value)}
                          className="h-12 border-[#dcdcdc] bg-white pr-11 pl-4 text-[13px]"
                        />
                        <button
                          type="button"
                          aria-label={showLoginPass ? 'Hide password' : 'Show password'}
                          onClick={() => setShowLoginPass(prev => !prev)}
                          className="absolute right-3 cursor-pointer p-1 text-[#5c6066] hover:text-primary"
                        >
                          {showLoginPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="w-fit cursor-pointer text-[12px] text-primary underline underline-offset-4 transition-opacity hover:opacity-70"
                    >
                      {t.account.forgotPassword}
                    </button>

                    <div className="flex items-center gap-3 border border-[#e0e0e0] bg-[#fafafa] px-4 py-3.5">
                      <Checkbox
                        id="rememberSession"
                        checked={rememberMe}
                        onCheckedChange={v => setRememberMe(Boolean(v))}
                      />
                      <Label htmlFor="rememberSession" className="cursor-pointer text-[12px] font-normal text-[#4a4d52]">
                        {t.account.rememberSession}
                      </Label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-12 w-full text-[12.5px] font-semibold"
                  >
                    {submitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      t.account.signIn
                    )}
                  </Button>
                </form>
              )}

              {mode === 'register' && (
                <form onSubmit={handleRegister} className="flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <h2 className="text-[14.5px] font-bold text-primary">
                      {t.account.createAccountCta}
                    </h2>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="regFirstName" className="text-[11.5px] text-[#5c6066]">
                          {t.checkout.firstName} *
                        </Label>
                        <Input
                          id="regFirstName"
                          autoComplete="given-name"
                          required
                          value={regFirstName}
                          onChange={e => setRegFirstName(e.target.value)}
                          className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="regLastName" className="text-[11.5px] text-[#5c6066]">
                          {t.checkout.lastName} *
                        </Label>
                        <Input
                          id="regLastName"
                          autoComplete="family-name"
                          required
                          value={regLastName}
                          onChange={e => setRegLastName(e.target.value)}
                          className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="regEmail" className="text-[11.5px] text-[#5c6066]">
                        {t.checkout.email} *
                      </Label>
                      <Input
                        id="regEmail"
                        type="email"
                        autoComplete="email"
                        required
                        value={regEmail}
                        onChange={e => setRegEmail(e.target.value)}
                        className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="regPhone" className="text-[11.5px] text-[#5c6066]">
                        {t.account.phoneOptionalLabel}
                      </Label>
                      <Input
                        id="regPhone"
                        type="tel"
                        autoComplete="tel"
                        value={regPhone}
                        onChange={e => setRegPhone(e.target.value)}
                        className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="regPass" className="text-[11.5px] text-[#5c6066]">
                        {t.account.passwordLabel} * ({t.account.passwordHint})
                      </Label>
                      <div className="relative flex items-center">
                        <Input
                          id="regPass"
                          type={showRegPass ? 'text' : 'password'}
                          autoComplete="new-password"
                          minLength={8}
                          required
                          value={regPass}
                          onChange={e => setRegPass(e.target.value)}
                          className="h-11 border-[#dcdcdc] bg-white pr-11 pl-3.5 text-[13px]"
                        />
                        <button
                          type="button"
                          aria-label={showRegPass ? 'Hide password' : 'Show password'}
                          onClick={() => setShowRegPass(prev => !prev)}
                          className="absolute right-3 cursor-pointer p-1 text-[#5c6066] hover:text-primary"
                        >
                          {showRegPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="regConfirmPass" className="text-[11.5px] text-[#5c6066]">
                        {t.account.confirmPasswordLabel} *
                      </Label>
                      <Input
                        id="regConfirmPass"
                        type={showRegPass ? 'text' : 'password'}
                        autoComplete="new-password"
                        minLength={8}
                        required
                        value={regConfirmPass}
                        onChange={e => setRegConfirmPass(e.target.value)}
                        className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-12 w-full text-[12.5px] font-semibold"
                  >
                    {submitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      t.account.register
                    )}
                  </Button>
                </form>
              )}

              {mode === 'forgot' && (
                <form onSubmit={handleForgotPassword} className="flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-col gap-5">
                    <h2 className="text-[14.5px] font-bold text-primary">
                      {t.account.forgotHeading}
                    </h2>
                    <p className="text-[12.5px] leading-relaxed text-[#5c6066]">
                      {t.account.forgotPasswordDesc}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="forgotEmail" className="text-[11.5px] text-[#5c6066]">
                        {t.checkout.email} *
                      </Label>
                      <Input
                        id="forgotEmail"
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={e => setForgotEmail(e.target.value)}
                        className="h-12 border-[#dcdcdc] bg-white px-4 text-[13px]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-12 w-full text-[12.5px] font-semibold"
                    >
                      {submitting ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        t.account.sendResetLink
                      )}
                    </Button>
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="text-center text-xs text-primary underline underline-offset-4 hover:opacity-75"
                    >
                      {t.account.resetHeading}
                    </button>
                  </div>
                </form>
              )}

              {mode === 'reset' && (
                <form onSubmit={handleResetPassword} className="flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <h2 className="text-[14.5px] font-bold text-primary">
                      {t.account.resetHeading}
                    </h2>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="resetToken" className="text-[11.5px] text-[#5c6066]">
                        {t.account.resetTokenLabel} *
                      </Label>
                      <Input
                        id="resetToken"
                        required
                        value={actionToken}
                        onChange={e => setActionToken(e.target.value)}
                        className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="resetPass" className="text-[11.5px] text-[#5c6066]">
                        {t.account.newPasswordLabel} *
                      </Label>
                      <Input
                        id="resetPass"
                        type="password"
                        minLength={8}
                        required
                        value={resetPass}
                        onChange={e => setResetPass(e.target.value)}
                        className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="resetConfirmPass" className="text-[11.5px] text-[#5c6066]">
                        {t.account.confirmNewPasswordLabel} *
                      </Label>
                      <Input
                        id="resetConfirmPass"
                        type="password"
                        minLength={8}
                        required
                        value={resetConfirmPass}
                        onChange={e => setResetConfirmPass(e.target.value)}
                        className="h-11 border-[#dcdcdc] bg-white px-3.5 text-[13px]"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-12 w-full text-[12.5px] font-semibold"
                  >
                    {submitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      t.account.resetPasswordCta
                    )}
                  </Button>
                </form>
              )}

              {mode === 'verify' && (
                <form onSubmit={handleVerifyAccount} className="flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <h2 className="text-[14.5px] font-bold text-primary">
                      {t.account.verificationPendingTitle}
                    </h2>
                    <p className="text-[12.5px] leading-relaxed text-[#5c6066]">
                      {t.account.verifyEmailDesc}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="verifyToken" className="text-[11.5px] text-[#5c6066]">
                        {t.account.resetTokenLabel} *
                      </Label>
                      <Input
                        id="verifyToken"
                        required
                        value={actionToken}
                        onChange={e => setActionToken(e.target.value)}
                        className="h-12 border-[#dcdcdc] bg-white px-4 text-[13px]"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-12 w-full text-[12.5px] font-semibold"
                  >
                    {submitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      t.account.verifyEmailCta
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AuthenticatedMemberPortal({ customer }: { customer: CustomerProfile }) {
  const { locale, t } = useI18n();
  const { orders: sessionOrders, currency } = useCart();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState<MemberTab>('orders');
  const [signingOut, setSigningOut] = useState(false);

  const combinedOrders = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{
      orderCode: string;
      placedAt: string;
      itemCount: number;
      status: string;
      totalThb: number;
    }> = [];

    for (const o of customer.orders) {
      if (seen.has(o.orderCode)) continue;
      seen.add(o.orderCode);
      list.push({
        orderCode: o.orderCode,
        placedAt: o.placedAt,
        itemCount: o.itemCount,
        status: o.state,
        totalThb: o.totalThb,
      });
    }
    for (const o of sessionOrders) {
      if (seen.has(o.orderCode)) continue;
      seen.add(o.orderCode);
      list.push({
        orderCode: o.orderCode,
        placedAt: o.placedAt,
        itemCount: o.itemCount,
        status: o.status,
        totalThb: o.totalThb,
      });
    }
    return list;
  }, [customer.orders, sessionOrders]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await logout();
    setSigningOut(false);
    toast.success(locale === 'th' ? 'ออกจากระบบเรียบร้อยแล้ว' : 'Signed out');
  };

  return (
    <section className="min-h-[calc(100vh-110px)] bg-[#f7f7f7] py-14 pb-24">
      <div className="vmi-wrapper flex flex-col gap-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5e8] pb-6">
          <div>
            <span className="text-label-luxury text-primary/65">{t.account.eyebrow}</span>
            <h1 className="text-serif-large mt-1.5 text-primary">
              {`${customer.firstName} ${customer.lastName}`.trim() || customer.emailAddress}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span>{customer.emailAddress}</span>
              <span className="text-xs">
                {t.account.memberSince}{' '}
                {new Date(customer.createdAt).toLocaleDateString(
                  locale === 'th' ? 'th-TH' : 'en-GB',
                  { year: 'numeric', month: 'short', day: 'numeric' },
                )}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="bg-white font-semibold"
            disabled={signingOut}
            onClick={handleSignOut}
          >
            {signingOut ? <Loader2 className="size-4 animate-spin" /> : t.account.signOut}
          </Button>
        </div>

        {/* Clean Minimal Tab Strip */}
        <div className="flex flex-wrap gap-8 border-b border-[#e2e5e8]">
          {(
            [
              { id: 'orders', label: t.account.tabOrders },
              { id: 'profile', label: t.account.tabProfile },
              { id: 'security', label: t.account.tabSecurity },
            ] as const
          ).map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                '-mb-px cursor-pointer border-b-2 pb-3 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors',
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-[#6f747b] hover:text-primary',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'orders' && (
          <div className="flex flex-col gap-8">
            <Card className="border-[#e2e5e8] bg-white shadow-none">
              <CardHeader>
                <Badge variant="outline" className="w-fit bg-[#f7f7f7] text-primary">
                  VMI MEMBER
                </Badge>
                <CardTitle className="text-serif-medium text-primary">
                  {t.account.tierTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {t.account.tierDesc}
              </CardContent>
            </Card>

            <div className="flex flex-col gap-4">
              <h2 className="text-label-luxury text-primary">
                {t.account.orderHistory} ({combinedOrders.length})
              </h2>

              {combinedOrders.length === 0 ? (
                <div className="flex flex-col items-center gap-4 border border-[#e2e5e8] bg-white py-12 text-center">
                  <p className="text-sm text-muted-foreground">{t.account.noOrders}</p>
                  <Button asChild>
                    <Link href="/collections">{t.cart.exploreBtn}</Link>
                  </Button>
                </div>
              ) : (
                <div className="border border-[#e2e5e8] bg-white px-6">
                  {combinedOrders.map(order => (
                    <div
                      key={order.orderCode}
                      className="grid grid-cols-2 items-center gap-4 border-b border-[#eeeeee] py-4 text-sm last:border-b-0 sm:grid-cols-4"
                    >
                      <div>
                        <strong className="font-mono text-primary">#{order.orderCode}</strong>
                        <div className="text-xs text-muted-foreground">
                          {new Date(order.placedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div>
                        {locale === 'th'
                          ? `${order.itemCount} ขวด`
                          : `${order.itemCount} ${order.itemCount === 1 ? 'bottle' : 'bottles'}`}
                      </div>
                      <div>
                        <Badge variant="outline">{order.status}</Badge>
                      </div>
                      <div className="text-right font-semibold tabular-nums text-primary">
                        {formatThb(order.totalThb, currency)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <ProfileEditor
              key={`${customer.firstName}:${customer.lastName}:${customer.phoneNumber ?? ''}`}
              customer={customer}
            />
            <AddressManager customer={customer} />
          </div>
        )}

        {activeTab === 'security' && <SecurityEditor />}
      </div>
    </section>
  );
}

function ProfileEditor({ customer }: { customer: CustomerProfile }) {
  const { t } = useI18n();
  const { updateProfile } = useAuth();

  const [firstName, setFirstName] = useState(customer.firstName);
  const [lastName, setLastName] = useState(customer.lastName);
  const [phoneNumber, setPhoneNumber] = useState(customer.phoneNumber ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const res = await updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phoneNumber: phoneNumber.trim() || undefined,
    });
    setSaving(false);
    if (!res.ok) {
      setError(res.error ?? 'Unable to update profile');
      return;
    }
    toast.success(t.account.profileSaved);
  };

  return (
    <form
      onSubmit={handleSave}
      className="flex flex-col gap-5 border border-[#e2e5e8] bg-white p-7"
    >
      <h2 className="text-label-luxury text-primary">{t.account.tabProfile}</h2>
      {error && (
        <div className="border border-[#c53030]/40 bg-[#fff5f5] px-4 py-3 text-xs text-[#9b2c2c]">
          {error}
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="profFirst" className="text-xs text-muted-foreground">
          {t.checkout.firstName} *
        </Label>
        <Input
          id="profFirst"
          required
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="profLast" className="text-xs text-muted-foreground">
          {t.checkout.lastName} *
        </Label>
        <Input
          id="profLast"
          required
          value={lastName}
          onChange={e => setLastName(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="profEmail" className="text-xs text-muted-foreground">
          {t.checkout.email}
        </Label>
        <Input id="profEmail" disabled value={customer.emailAddress} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="profPhone" className="text-xs text-muted-foreground">
          {t.checkout.phone}
        </Label>
        <Input
          id="profPhone"
          type="tel"
          value={phoneNumber}
          onChange={e => setPhoneNumber(e.target.value)}
        />
      </div>
      <Button type="submit" disabled={saving} className="mt-2 h-11 w-fit px-7 font-semibold">
        {saving ? <Loader2 className="size-4 animate-spin" /> : t.account.saveProfile}
      </Button>
    </form>
  );
}

function AddressManager({ customer }: { customer: CustomerProfile }) {
  const { locale, t } = useI18n();
  const { addAddress, removeAddress } = useAuth();

  const [showAddForm, setShowAddForm] = useState(false);
  const [fullName, setFullName] = useState(
    `${customer.firstName} ${customer.lastName}`.trim(),
  );
  const [streetLine1, setStreetLine1] = useState('');
  const [streetLine2, setStreetLine2] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [countryCode, setCountryCode] = useState<CountryCode>('TH');
  const [phoneNumber, setPhoneNumber] = useState(customer.phoneNumber ?? '');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const res = await addAddress({
      fullName: fullName.trim(),
      streetLine1: streetLine1.trim(),
      streetLine2: streetLine2.trim() || undefined,
      city: city.trim(),
      province: province.trim(),
      postalCode: postalCode.trim(),
      countryCode,
      phoneNumber: phoneNumber.trim() || undefined,
      defaultShippingAddress: true,
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.error ?? 'Unable to save address');
      return;
    }

    setStreetLine1('');
    setStreetLine2('');
    setCity('');
    setProvince('');
    setPostalCode('');
    setShowAddForm(false);
    toast.success(
      locale === 'th' ? 'บันทึกที่อยู่เรียบร้อยแล้ว' : 'Delivery address saved.',
    );
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    const res = await removeAddress(id);
    setDeletingId(null);
    if (!res.ok) {
      toast.error(res.error ?? 'Unable to delete address');
    }
  };

  return (
    <div className="flex flex-col gap-5 border border-[#e2e5e8] bg-white p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-label-luxury text-primary">{t.account.savedAddresses}</h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5 font-semibold"
          onClick={() => {
            setError(null);
            setShowAddForm(prev => !prev);
          }}
        >
          <Plus className="size-3.5" />
          {showAddForm ? t.account.cancelAddAddress : t.account.addAddress}
        </Button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddAddress} className="flex flex-col gap-4 border border-[#e2e5e8] bg-[#fafafa] p-5">
          {error && (
            <div className="border border-[#c53030]/40 bg-[#fff5f5] px-4 py-3 text-xs text-[#9b2c2c]">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1 sm:col-span-2">
              <Label htmlFor="addrFullName" className="text-xs text-muted-foreground">
                {t.account.fullNameLabel} *
              </Label>
              <Input
                id="addrFullName"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="bg-white"
              />
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <Label htmlFor="addrLine1" className="text-xs text-muted-foreground">
                {t.account.streetLine1Label} *
              </Label>
              <Input
                id="addrLine1"
                required
                value={streetLine1}
                onChange={e => setStreetLine1(e.target.value)}
                className="bg-white"
              />
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <Label htmlFor="addrLine2" className="text-xs text-muted-foreground">
                {t.account.streetLine2Label}
              </Label>
              <Input
                id="addrLine2"
                value={streetLine2}
                onChange={e => setStreetLine2(e.target.value)}
                className="bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="addrCity" className="text-xs text-muted-foreground">
                {t.account.cityLabel} *
              </Label>
              <Input
                id="addrCity"
                required
                value={city}
                onChange={e => setCity(e.target.value)}
                className="bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="addrProvince" className="text-xs text-muted-foreground">
                {t.account.provinceLabel} *
              </Label>
              <Input
                id="addrProvince"
                required
                value={province}
                onChange={e => setProvince(e.target.value)}
                className="bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="addrPostal" className="text-xs text-muted-foreground">
                {t.account.postalCodeLabel} *
              </Label>
              <Input
                id="addrPostal"
                required
                value={postalCode}
                onChange={e => setPostalCode(e.target.value)}
                className="bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label className="text-xs text-muted-foreground">
                {t.account.countryLabel} *
              </Label>
              <Select value={countryCode} onValueChange={v => setCountryCode(v as CountryCode)}>
                <SelectTrigger className="w-full bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="TH">Thailand (TH)</SelectItem>
                    <SelectItem value="SG">Singapore (SG)</SelectItem>
                    <SelectItem value="JP">Japan (JP)</SelectItem>
                    <SelectItem value="CH">Switzerland (CH)</SelectItem>
                    <SelectItem value="GB">United Kingdom (GB)</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <Label htmlFor="addrPhone" className="text-xs text-muted-foreground">
                {t.checkout.phone}
              </Label>
              <Input
                id="addrPhone"
                type="tel"
                value={phoneNumber}
                onChange={e => setPhoneNumber(e.target.value)}
                className="bg-white"
              />
            </div>
          </div>
          <Button type="submit" disabled={saving} className="h-10 w-fit px-6 font-semibold">
            {saving ? <Loader2 className="size-4 animate-spin" /> : t.account.saveAddress}
          </Button>
        </form>
      )}

      {customer.addresses.length === 0 ? (
        <p className="py-6 text-sm text-muted-foreground">{t.account.noAddresses}</p>
      ) : (
        <div className="flex flex-col gap-3">
          {customer.addresses.map(addr => (
            <div
              key={addr.id}
              className="flex items-start justify-between gap-4 border border-[#e2e5e8] p-4"
            >
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary/70" />
                <div className="flex flex-col gap-1 text-xs leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-[13px] text-primary">{addr.fullName}</strong>
                    {addr.defaultShippingAddress && (
                      <Badge variant="outline" className="text-[10px]">
                        {t.account.defaultShippingBadge}
                      </Badge>
                    )}
                  </div>
                  <span className="text-foreground">
                    {addr.streetLine1}
                    {addr.streetLine2 ? `, ${addr.streetLine2}` : ''}
                  </span>
                  <span className="text-muted-foreground">
                    {[addr.city, addr.province, addr.postalCode, addr.countryName]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                  {addr.phoneNumber && (
                    <span className="text-muted-foreground">{addr.phoneNumber}</span>
                  )}
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t.account.deleteAddress}
                disabled={deletingId === addr.id}
                onClick={() => handleDelete(addr.id)}
              >
                {deletingId === addr.id ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Trash2 className="size-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SecurityEditor() {
  const { locale, t } = useI18n();
  const { changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 8) {
      setError(
        locale === 'th'
          ? 'รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร'
          : 'New password must be at least 8 characters.',
      );
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setError(
        locale === 'th' ? 'รหัสผ่านใหม่ไม่ตรงกัน' : 'New passwords do not match.',
      );
      return;
    }

    setSaving(true);
    const res = await changePassword({
      currentPassword,
      newPassword,
      confirmNewPassword,
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.error ?? 'Unable to update password');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    toast.success(t.account.passwordUpdated);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-lg flex-col gap-5 border border-[#e2e5e8] bg-white p-7"
    >
      <h2 className="text-label-luxury text-primary">{t.account.changePasswordHeading}</h2>
      {error && (
        <div className="border border-[#c53030]/40 bg-[#fff5f5] px-4 py-3 text-xs text-[#9b2c2c]">
          {error}
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="curPass" className="text-xs text-muted-foreground">
          {t.account.currentPasswordLabel} *
        </Label>
        <Input
          id="curPass"
          type="password"
          autoComplete="current-password"
          required
          value={currentPassword}
          onChange={e => setCurrentPassword(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="newPass" className="text-xs text-muted-foreground">
          {t.account.newPasswordLabel} * ({t.account.passwordHint})
        </Label>
        <Input
          id="newPass"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="confNewPass" className="text-xs text-muted-foreground">
          {t.account.confirmNewPasswordLabel} *
        </Label>
        <Input
          id="confNewPass"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          value={confirmNewPassword}
          onChange={e => setConfirmNewPassword(e.target.value)}
        />
      </div>
      <Button type="submit" disabled={saving} className="mt-2 h-11 w-fit px-7 font-semibold">
        {saving ? <Loader2 className="size-4 animate-spin" /> : t.account.changePasswordCta}
      </Button>
    </form>
  );
}