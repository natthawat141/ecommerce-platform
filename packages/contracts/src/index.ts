import { z } from 'zod';

export type Locale = 'en' | 'th';

export interface LocalizedText {
  en: string;
  th: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  volumeLabel: LocalizedText;
  servings: number;
  priceThb: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  refCode: string;
  collectionSlug: string;
  collectionName: LocalizedText;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  badge?: LocalizedText;
  ritual: 'cellular-longevity' | 'morning-vitality' | 'skin-radiance' | 'evening-restoration';
  origin: 'swiss-alps' | 'himalayan-ridge' | 'kyoto-uji' | 'nordic-marine';
  featuredImage: string;
  detailImage: string;
  galleryImages: string[];
  extractionMethod: LocalizedText;
  activeCompounds: LocalizedText;
  terroir: LocalizedText;
  dosageRitual: LocalizedText;
  shelfLife: LocalizedText;
  variants: ProductVariant[];
}

export interface CollectionSummary {
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  bannerImage: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  variantId: string;
  sku: string;
  name: LocalizedText;
  volumeLabel: LocalizedText;
  unitPriceThb: number;
  quantity: number;
  image: string;
}

export const CheckoutLineSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  sku: z.string().min(1),
  name: z.string().min(1),
  unitPriceThb: z.number().int().positive(),
  quantity: z.number().int().min(1).max(24),
});

export const CheckoutSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z.email('Please enter a valid email address'),
  phone: z.string().trim().min(8, 'Phone number is required'),
  addressLine1: z.string().trim().min(4, 'Delivery address is required'),
  district: z.string().trim().min(2, 'District or city is required'),
  province: z.string().trim().min(2, 'Province is required'),
  postalCode: z.string().trim().min(4, 'Postal code is required'),
  countryCode: z.enum(['TH', 'SG', 'CH', 'JP', 'GB']),
  shippingMethodId: z.enum(['chilled-standard', 'chilled-bkk-express', 'chilled-air-intl']),
  paymentMethod: z.enum(['promptpay-direct', 'private-card']),
  bankReference: z.string().optional(),
  items: z.array(CheckoutLineSchema).min(1, 'Your reserve bag is empty'),
});

export type CheckoutPayload = z.infer<typeof CheckoutSchema>;

export interface OrderConfirmation {
  orderCode: string;
  placedAt: string;
  status: 'PaymentSettled' | 'AwaitingBankCallback';
  source: 'vendure' | 'poc-ledger';
  customerName: string;
  email: string;
  shippingMethodLabel: string;
  paymentMethod: 'promptpay-direct' | 'private-card';
  bankReference: string;
  subtotalThb: number;
  shippingThb: number;
  totalThb: number;
  itemCount: number;
}

export const ConciergeBookingSchema = z.object({
  lounge: z.string().trim().min(2),
  guestName: z.string().trim().min(2, 'Please provide your name'),
  guestEmail: z.email('Please enter a valid email address'),
  preferredDate: z.string().trim().optional(),
  notes: z.string().trim().max(500).optional(),
});

export type ConciergeBookingPayload = z.infer<typeof ConciergeBookingSchema>;

export const RegisterSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
    email: z.email('Please enter a valid email address'),
    phoneNumber: z.string().trim().optional(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128, 'Password must be 128 characters or fewer'),
    confirmPassword: z.string(),
  })
  .refine(d => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type RegisterPayload = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional().default(true),
});

export type LoginPayload = z.infer<typeof LoginSchema>;

export const UpdateProfileSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  phoneNumber: z.string().trim().optional(),
});

export type UpdateProfilePayload = z.infer<typeof UpdateProfileSchema>;

export const ChangePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'New password must be at least 8 characters')
      .max(128, 'Password must be 128 characters or fewer'),
    confirmNewPassword: z.string(),
  })
  .refine(d => d.newPassword === d.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Passwords do not match',
  });

export type ChangePasswordPayload = z.infer<typeof ChangePasswordSchema>;

export const ForgotPasswordSchema = z.object({
  email: z.email('Please enter a valid email address'),
});

export type ForgotPasswordPayload = z.infer<typeof ForgotPasswordSchema>;

export const ResetPasswordSchema = z
  .object({
    token: z.string().trim().min(1, 'Reset token is required'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128, 'Password must be 128 characters or fewer'),
    confirmPassword: z.string(),
  })
  .refine(d => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type ResetPasswordPayload = z.infer<typeof ResetPasswordSchema>;

export const VerifyAccountSchema = z.object({
  token: z.string().trim().min(1, 'Verification token is required'),
  password: z.string().optional(),
});

export type VerifyAccountPayload = z.infer<typeof VerifyAccountSchema>;

export const CustomerAddressInputSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  streetLine1: z.string().trim().min(3, 'Street address is required'),
  streetLine2: z.string().trim().optional(),
  city: z.string().trim().min(1, 'District or city is required'),
  province: z.string().trim().min(1, 'Province is required'),
  postalCode: z.string().trim().min(3, 'Postal code is required'),
  countryCode: z.enum(['TH', 'SG', 'CH', 'JP', 'GB']),
  phoneNumber: z.string().trim().optional(),
  defaultShippingAddress: z.boolean().optional().default(true),
});

export type CustomerAddressInput = z.infer<typeof CustomerAddressInputSchema>;

export interface CustomerAddress {
  id: string;
  fullName: string;
  streetLine1: string;
  streetLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  countryCode: string;
  countryName: string;
  phoneNumber?: string;
  defaultShippingAddress: boolean;
  defaultBillingAddress: boolean;
}

export interface CustomerOrderSummary {
  id: string;
  orderCode: string;
  state: string;
  placedAt: string;
  totalThb: number;
  currencyCode: string;
  itemCount: number;
}

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  emailAddress: string;
  phoneNumber?: string;
  createdAt: string;
  addresses: CustomerAddress[];
  orders: CustomerOrderSummary[];
}
