'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, QrCode } from 'lucide-react';
import { toast } from 'sonner';
import {
  CheckoutSchema,
  type CustomerProfile,
  type OrderConfirmation,
} from '@vmi/contracts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/features/auth/auth-context';
import { formatThb } from '@/features/catalog/catalog-data';
import { useCart } from '@/features/cart/cart-context';
import { useI18n } from '@/features/i18n/i18n-context';
import { cn } from '@/lib/utils';

type CountryCode = 'TH' | 'SG' | 'CH' | 'JP' | 'GB';

const ALLOWED_COUNTRIES = new Set<CountryCode>(['TH', 'SG', 'CH', 'JP', 'GB']);

function toCountryCode(raw?: string): CountryCode {
  if (raw && ALLOWED_COUNTRIES.has(raw as CountryCode)) {
    return raw as CountryCode;
  }
  return 'TH';
}

export default function CheckoutPage() {
  const { customer, refreshCustomer } = useAuth();
  return (
    <CheckoutContent
      key={customer?.id ?? 'guest'}
      customer={customer}
      refreshCustomer={refreshCustomer}
    />
  );
}

function CheckoutContent({
  customer,
  refreshCustomer,
}: {
  customer: CustomerProfile | null;
  refreshCustomer: () => Promise<void>;
}) {
  const { locale, t, pick } = useI18n();
  const { items, subtotalThb, currency, clearCart, recordOrder } = useCart();

  const defaultAddr =
    customer?.addresses.find(a => a.defaultShippingAddress) ?? customer?.addresses[0];

  const [firstName, setFirstName] = useState(() => customer?.firstName ?? '');
  const [lastName, setLastName] = useState(() => customer?.lastName ?? '');
  const [email, setEmail] = useState(() => customer?.emailAddress ?? '');
  const [phone, setPhone] = useState(
    () => defaultAddr?.phoneNumber ?? customer?.phoneNumber ?? '',
  );
  const [addressLine1, setAddressLine1] = useState(() => defaultAddr?.streetLine1 ?? '');
  const [district, setDistrict] = useState(() => defaultAddr?.city ?? '');
  const [province, setProvince] = useState(() => defaultAddr?.province ?? '');
  const [postalCode, setPostalCode] = useState(() => defaultAddr?.postalCode ?? '');
  const [countryCode, setCountryCode] = useState<CountryCode>(() =>
    toCountryCode(defaultAddr?.countryCode),
  );
  const [shippingMethodId, setShippingMethodId] = useState<
    'chilled-standard' | 'chilled-bkk-express' | 'chilled-air-intl'
  >('chilled-standard');
  const [paymentMethod, setPaymentMethod] = useState<'promptpay-direct' | 'private-card'>(
    'promptpay-direct',
  );
  const [bankVerified, setBankVerified] = useState(false);
  const [verifyingBank, setVerifyingBank] = useState(false);
  const [promptPayQrPayload, setPromptPayQrPayload] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(900);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (paymentMethod !== 'promptpay-direct' || bankVerified) return;
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [paymentMethod, bankVerified]);

  const shippingOptions = [
    {
      id: 'chilled-standard' as const,
      label:
        locale === 'th'
          ? 'จัดส่งควบคุมความเย็นฟรี (กรุงเทพฯ และปริมณฑล)'
          : 'Complimentary Chilled Courier (Thailand)',
      desc:
        locale === 'th'
          ? 'บรรจุกล่องเก็บความเย็น 4–8°C ถึงภายใน 24 ชม.'
          : '4–8°C insulated thermal vault dispatch',
      feeThb: 0,
    },
    {
      id: 'chilled-bkk-express' as const,
      label:
        locale === 'th'
          ? 'ส่งด่วนพิเศษภายในวันเดียวกัน (กทม.)'
          : 'Same-Day Bangkok White-Glove Refrigerated Concierge',
      desc:
        locale === 'th'
          ? 'นัดรับรอบเวลาส่วนตัวภายใน 3 ชั่วโมง'
          : 'Dedicated refrigerated courier within 3 hours',
      feeThb: 350,
    },
    {
      id: 'chilled-air-intl' as const,
      label:
        locale === 'th'
          ? 'ขนส่งควบคุมอุณหภูมิทางอากาศระหว่างประเทศ'
          : 'International Thermal-Controlled Air Express',
      desc:
        locale === 'th'
          ? 'สิงคโปร์ ญี่ปุ่น สวิตเซอร์แลนด์ สหราชอาณาจักร'
          : 'Singapore, Japan, Switzerland & UK',
      feeThb: 1200,
    },
  ];

  const selectedShipping =
    shippingOptions.find(s => s.id === shippingMethodId) ?? shippingOptions[0];
  const totalThb = subtotalThb + selectedShipping.feeThb;
  const bankReference = `VMI-QR-${String(totalThb).slice(0, 4)}88`;

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const payload = {
      firstName,
      lastName,
      email,
      phone,
      addressLine1,
      district,
      province,
      postalCode,
      countryCode,
      shippingMethodId,
      paymentMethod,
      bankReference: paymentMethod === 'promptpay-direct' ? bankReference : undefined,
      items: items.map(i => ({
        productId: i.productId,
        variantId: i.variantId,
        sku: i.sku,
        name: i.name.en,
        unitPriceThb: i.unitPriceThb,
        quantity: i.quantity,
      })),
    };

    const clientCheck = CheckoutSchema.safeParse(payload);
    if (!clientCheck.success) {
      setErrorMsg(clientCheck.error.issues[0]?.message ?? 'Please check your form details');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { order?: OrderConfirmation; error?: string };
      if (!res.ok || !json.order) {
        throw new Error(json.error ?? 'Checkout failed');
      }
      recordOrder(json.order);
      clearCart();
      setConfirmation(json.order);
      if (customer) {
        void refreshCustomer();
      }
      toast.success(`${t.checkout.confirmedTitle}: #${json.order.orderCode}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to process checkout');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <section className="vmi-wrapper py-16 pb-24">
        <Card className="mx-auto max-w-xl border bg-muted p-6 shadow-none sm:p-10">
          <CardHeader className="items-center gap-2 text-center">
            <Badge className="px-3 py-1 text-[10px] tracking-[0.12em] uppercase">
              {confirmation.status}
            </Badge>
            <CardTitle className="text-serif-medium text-primary">
              {t.checkout.thankYou}, {confirmation.customerName}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-5 text-center">
            <p className="text-sm text-foreground">{t.checkout.confirmedDesc}</p>
            <p className="font-mono text-sm font-bold text-primary">
              #{confirmation.orderCode} · {confirmation.bankReference}
            </p>

            <div className="grid w-full grid-cols-3 gap-3 border-y py-4 text-xs">
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground">
                  {locale === 'th' ? 'ยอดสุทธิ' : 'Total'}
                </span>
                <strong className="tabular-nums text-primary">
                  {formatThb(confirmation.totalThb, currency)}
                </strong>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground">
                  {locale === 'th' ? 'จำนวน' : 'Items'}
                </span>
                <strong>
                  {locale === 'th'
                    ? `${confirmation.itemCount} ขวด`
                    : `${confirmation.itemCount} ${confirmation.itemCount === 1 ? 'bottle' : 'bottles'}`}
                </strong>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground">
                  {locale === 'th' ? 'คลังควบคุมความเย็น' : 'Cold-Chain Vault'}
                </span>
                <strong>{locale === 'th' ? 'กรุงเทพฯ 4–8°C' : 'Bangkok 4–8°C'}</strong>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button className="h-11 px-6 text-[12px] font-semibold" asChild>
                <Link href="/account">{t.checkout.viewOrders}</Link>
              </Button>
              <Button variant="outline" className="h-11 bg-background px-6 text-[12px] font-semibold" asChild>
                <Link href="/collections">{t.cart.continueShopping}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-110px)] bg-[#f7f7f7] py-12 pb-24">
      <div className="vmi-wrapper">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5e8] pb-5">
          <div>
            <span className="text-label-luxury text-primary/65">{t.checkout.eyebrow}</span>
            <h1 className="text-serif-large mt-1.5 text-primary">{t.checkout.title}</h1>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.12em] uppercase">
            <Link href="/cart" className="text-primary/55 hover:text-primary">
              01 · {locale === 'th' ? 'ถุงสินค้า' : 'Bag'}
            </Link>
            <span className="text-primary/35">/</span>
            <span className="text-primary underline underline-offset-4">
              02 · {locale === 'th' ? 'จัดส่งและชำระเงิน' : 'Checkout'}
            </span>
            <span className="text-primary/35">/</span>
            <span className="text-primary/45">
              03 · {locale === 'th' ? 'ยืนยัน' : 'Confirmed'}
            </span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-4 border border-[#e2e5e8] bg-white py-16 text-center">
            <p className="text-serif-medium text-primary">{t.cart.emptyTitle}</p>
            <Button className="h-11 px-7 text-[12px] font-semibold" asChild>
              <Link href="/collections">{t.cart.exploreBtn}</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleCheckout} className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.4fr_0.8fr]">
            <div className="flex flex-col gap-7">
              {/* Step 1: Client Details */}
              <div className="flex flex-col gap-5 border border-[#e2e5e8] bg-white p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-label-luxury text-primary">{t.checkout.step1}</h2>
                  {customer ? (
                    <Badge variant="outline" className="border-[#d0d7dd] bg-[#f7f9fa] text-primary">
                      {locale === 'th'
                        ? `เข้าสู่ระบบในชื่อ ${customer.firstName} ${customer.lastName}`
                        : `Signed in as ${customer.firstName} ${customer.lastName}`}
                    </Badge>
                  ) : (
                    <Link
                      href="/account"
                      className="text-xs text-primary underline underline-offset-4 transition-opacity hover:opacity-70"
                    >
                      {locale === 'th' ? 'เป็นสมาชิกอยู่แล้ว? เข้าสู่ระบบ' : 'Already a member? Sign in'}
                    </Link>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="firstName" className="text-xs text-muted-foreground">{t.checkout.firstName} *</Label>
                    <Input id="firstName" required value={firstName} onChange={e => setFirstName(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="lastName" className="text-xs text-muted-foreground">{t.checkout.lastName} *</Label>
                    <Input id="lastName" required value={lastName} onChange={e => setLastName(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="email" className="text-xs text-muted-foreground">{t.checkout.email} *</Label>
                    <Input id="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="phone" className="text-xs text-muted-foreground">{t.checkout.phone} *</Label>
                    <Input id="phone" type="tel" required value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery Address */}
              <div className="flex flex-col gap-5 border border-[#e2e5e8] bg-white p-7">
                <h2 className="text-label-luxury text-primary">{t.checkout.step2}</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <Label htmlFor="addr" className="text-xs text-muted-foreground">{t.checkout.address} *</Label>
                    <Input id="addr" required value={addressLine1} onChange={e => setAddressLine1(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="district" className="text-xs text-muted-foreground">{t.checkout.district} *</Label>
                    <Input id="district" required value={district} onChange={e => setDistrict(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="province" className="text-xs text-muted-foreground">{t.checkout.province} *</Label>
                    <Input id="province" required value={province} onChange={e => setProvince(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="postalCode" className="text-xs text-muted-foreground">{t.checkout.postalCode} *</Label>
                    <Input id="postalCode" required value={postalCode} onChange={e => setPostalCode(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs text-muted-foreground">{t.checkout.country} *</Label>
                    <Select value={countryCode} onValueChange={v => setCountryCode(v as CountryCode)}>
                      <SelectTrigger className="w-full">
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
                </div>
              </div>

              {/* Step 3: Courier Selection */}
              <div className="flex flex-col gap-4 border border-[#e2e5e8] bg-white p-7">
                <h2 className="text-label-luxury text-primary">{t.checkout.step3}</h2>
                <RadioGroup
                  value={shippingMethodId}
                  onValueChange={v => setShippingMethodId(v as typeof shippingMethodId)}
                  className="flex flex-col gap-2.5"
                >
                  {shippingOptions.map(opt => (
                    <label
                      key={opt.id}
                      className={cn(
                        'grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3.5 border p-4 transition-colors',
                        shippingMethodId === opt.id ? 'border-primary bg-[#f8fafb]' : 'border-[#d2d2d2]',
                      )}
                    >
                      <RadioGroupItem value={opt.id} />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[12.5px] font-semibold text-primary">{opt.label}</span>
                        <span className="text-[11.5px] text-muted-foreground">{opt.desc}</span>
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-primary">
                        {opt.feeThb === 0 ? (locale === 'th' ? 'ฟรี' : 'Complimentary') : formatThb(opt.feeThb, currency)}
                      </span>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              {/* Step 4: Payment Settlement + Dynamic PromptPay QR */}
              <div className="flex flex-col gap-4 border border-[#e2e5e8] bg-white p-7">
                <h2 className="text-label-luxury text-primary">{t.checkout.step4}</h2>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={v => setPaymentMethod(v as typeof paymentMethod)}
                  className="flex flex-col gap-2.5"
                >
                  <label
                    className={cn(
                      'grid cursor-pointer grid-cols-[auto_1fr] items-center gap-3.5 border p-4',
                      paymentMethod === 'promptpay-direct' ? 'border-primary bg-[#f8fafb]' : 'border-[#d2d2d2]',
                    )}
                  >
                    <RadioGroupItem value="promptpay-direct" />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[12.5px] font-semibold text-primary">{t.checkout.promptpayTitle}</span>
                      <span className="text-[11.5px] text-muted-foreground">{t.checkout.promptpayDesc}</span>
                    </div>
                  </label>

                  <label
                    className={cn(
                      'grid cursor-pointer grid-cols-[auto_1fr] items-center gap-3.5 border p-4',
                      paymentMethod === 'private-card' ? 'border-primary bg-[#f8fafb]' : 'border-[#d2d2d2]',
                    )}
                  >
                    <RadioGroupItem value="private-card" />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[12.5px] font-semibold text-primary">{t.checkout.cardTitle}</span>
                      <span className="text-[11.5px] text-muted-foreground">{t.checkout.cardDesc}</span>
                    </div>
                  </label>
                </RadioGroup>

                {paymentMethod === 'promptpay-direct' && (
                  <div className="mt-2 grid grid-cols-1 items-center gap-5 border bg-muted p-5 sm:grid-cols-[140px_1fr]">
                    <div className="flex aspect-square flex-col items-center justify-center border bg-background p-3">
                      <QrCode className="size-24 text-primary" strokeWidth={1.25} />
                      <span className="mt-1 font-mono text-[9.5px] text-muted-foreground">
                        {bankReference}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-primary">
                          PromptPay · {formatThb(totalThb, 'THB')}
                        </span>
                        {bankVerified ? (
                          <Badge className="gap-1">
                            <CheckCircle2 />
                            {t.checkout.bankConfirmedBadge}
                          </Badge>
                        ) : (
                          <Badge variant="outline">EXP {formatTimer(countdown)}</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {t.checkout.promptpayDesc}
                      </p>
                      <Button
                        type="button"
                        variant={bankVerified ? 'secondary' : 'outline'}
                        size="sm"
                        disabled={verifyingBank || bankVerified}
                        className="w-fit bg-background"
                        onClick={async () => {
                          setVerifyingBank(true);
                          setErrorMsg(null);
                          try {
                            const qrRes = await fetch('/api/payments/promptpay', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                reference: bankReference,
                                amountThb: totalThb,
                              }),
                            });
                            const qrJson = (await qrRes.json()) as {
                              qrPayload?: string;
                              expiresAt?: string;
                              signature?: string;
                              error?: string;
                            };
                            if (!qrRes.ok || !qrJson.signature || !qrJson.expiresAt) {
                              throw new Error(qrJson.error ?? 'Unable to initialize PromptPay QR');
                            }
                            if (qrJson.qrPayload) {
                              setPromptPayQrPayload(qrJson.qrPayload);
                            }

                            const webhookBody = JSON.stringify({
                              idempotencyKey: `idem-${bankReference}`,
                              bankReference,
                              amountThb: totalThb,
                              currencyCode: 'THB',
                              payerBankCode: 'KBANK',
                              paidAt: qrJson.expiresAt,
                            });
                            const hookRes = await fetch('/api/payments/bank-webhook', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'x-vmi-bank-signature': qrJson.signature,
                              },
                              body: webhookBody,
                            });
                            const hookJson = (await hookRes.json()) as {
                              settlement?: { status: string; bankReference: string };
                              error?: string;
                            };
                            if (!hookRes.ok || !hookJson.settlement) {
                              throw new Error(hookJson.error ?? 'Bank webhook verification failed');
                            }
                            setBankVerified(true);
                            toast.success(
                              `${t.checkout.bankConfirmedBadge} · ${hookJson.settlement.bankReference}`,
                            );
                          } catch (err) {
                            toast.error(
                              err instanceof Error ? err.message : 'Unable to verify transfer',
                            );
                          } finally {
                            setVerifyingBank(false);
                          }
                        }}
                      >
                        {verifyingBank
                          ? locale === 'th'
                            ? 'กำลังตรวจสอบยอดโอน...'
                            : 'Verifying Transfer...'
                          : bankVerified
                            ? t.checkout.bankConfirmedBadge
                            : locale === 'th'
                              ? 'ตรวจสอบการโอน PromptPay'
                              : 'Verify PromptPay Transfer'}
                      </Button>
                      {promptPayQrPayload && (
                        <span className="truncate font-mono text-[10px] text-muted-foreground">
                          EMVCo: {promptPayQrPayload.slice(0, 38)}…
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div className="border border-destructive bg-[#fdf3f3] px-4 py-3 text-xs text-destructive">
                  {errorMsg}
                </div>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-12 w-full text-[12.5px] font-semibold"
              >
                {submitting ? t.checkout.submitting : `${t.checkout.confirmOrder} · ${formatThb(totalThb, currency)}`}
              </Button>
            </div>

            {/* Sticky Summary */}
            <aside className="flex flex-col gap-3 border border-[#e2e5e8] bg-white p-7 lg:sticky lg:top-28">
              <h2 className="text-label-luxury text-primary">
                {t.cart.title} ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <div className="flex flex-col gap-2.5 pt-2">
                {items.map(item => (
                  <div key={item.variantId} className="flex justify-between gap-3 text-xs">
                    <span>{item.quantity} × {pick(item.name)}</span>
                    <strong className="shrink-0 tabular-nums">
                      {formatThb(item.unitPriceThb * item.quantity, currency)}
                    </strong>
                  </div>
                ))}
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between text-[13px]">
                <span>{t.cart.subtotal}</span>
                <span className="tabular-nums">{formatThb(subtotalThb, currency)}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span>{locale === 'th' ? 'ค่าจัดส่งควบคุมความเย็น' : 'Chilled Courier'}</span>
                <span className="tabular-nums">
                  {selectedShipping.feeThb === 0
                    ? locale === 'th' ? 'ฟรี' : 'Complimentary'
                    : formatThb(selectedShipping.feeThb, currency)}
                </span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between text-base font-bold text-primary">
                <span>{locale === 'th' ? 'ยอดรวมสุทธิ' : 'Total'}</span>
                <span className="tabular-nums">{formatThb(totalThb, currency)}</span>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}