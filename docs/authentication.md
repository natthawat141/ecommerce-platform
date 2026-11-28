# VMI Wellness — Member Registration & Authentication Documentation

เอกสารนี้อธิบายสถาปัตยกรรม การเชื่อมต่อ API ความปลอดภัยของ Session และคู่มือการทำงานของระบบสมาชิก **VMI Wellness** ซึ่งเชื่อมต่อจริงระหว่าง Next.js BFF (`apps/web`) กับ **Vendure 3.8.2 Shop GraphQL API** (`backend/`)

---

## 1. ภาพรวมสถาปัตยกรรม (Architecture & Data Flow)

```mermaid
sequenceDiagram
    autonumber
    participant Browser as Browser (/account, /checkout)
    participant BFF as Next.js BFF (/api/auth/*)
    participant Client as @vmi/commerce-client
    participant Vendure as Vendure Shop API (:3000/shop-api)

    Browser->>BFF: POST /api/auth/register (Zod validated)
    BFF->>Client: registerCustomer(input)
    Client->>Vendure: mutation registerCustomerAccount
    Client->>Vendure: mutation login + query activeCustomer
    Vendure-->>Client: vendure-auth-token + Customer & Orders
    Client-->>BFF: { token, customer, requiresVerification: false }
    BFF-->>Browser: Set-Cookie: vmi_auth_token (HttpOnly, SameSite=Lax)

    Note over Browser,Vendure: เมื่อ Reload หน้า หรือเข้า /checkout
    Browser->>BFF: GET /api/auth/me (แนบ cookie อัตโนมัติ)
    BFF->>Client: fetchActiveCustomer(token)
    Client->>Vendure: query activeCustomer (Authorization: Bearer <token>)
    Vendure-->>BFF: CustomerProfile (addresses + orders)
    BFF-->>Browser: { authenticated: true, customer }
```

### หลักการออกแบบสำคัญ
1. **BFF Cookie Proxy Pattern**: เบราว์เซอร์ไม่ติดต่อ Vendure โดยตรง และ **ไม่เก็บ auth token ใน `localStorage` หรือ client JavaScript** ทุกคำขอผ่าน Route Handlers ภายใต้ `apps/web/src/app/api/auth/*`
2. **Real Backend Persistence**: ข้อมูลบัญชี รหัสผ่าน (bcrypt hash), ที่อยู่จัดส่ง และประวัติคำสั่งซื้อถูกบันทึกจริงใน Vendure (`backend/`) ผ่าน Shop GraphQL API
3. **Strict Input Validation**: ทุก request payload ถูกตรวจด้วย **Zod v4** (`@vmi/contracts`) ที่ฝั่งเซิร์ฟเวอร์ก่อนส่งต่อให้ Vendure

---

## 2. Session & Cookie Security

จัดการโดย [auth-cookie.ts](../apps/web/src/lib/auth-cookie.ts):

- **ชื่อ Cookie**: `vmi_auth_token` (`VMI_AUTH_COOKIE`)
- **Attributes**:
  - `httpOnly: true` — ป้องกัน JavaScript ฝั่ง client อ่าน token ผ่าน `document.cookie` (ลดความเสี่ยง XSS)
  - `sameSite: 'lax'` — ป้องกัน CSRF ในคำขอข้ามโดเมนทั่วไป
  - `path: '/'` — ใช้ได้ทุกหน้าและทุก API route ของ storefront
  - `secure` — เปิด `true` อัตโนมัติเมื่อ `x-forwarded-proto` เป็น `https` หรือ URL ขึ้นต้นด้วย `https://` และเป็น `false` บน HTTP localhost/LAN เพื่อรองรับทั้ง Safari, Chrome และ Production HTTPS behind Cloudflare/Reverse Proxy
- **อายุ Session (`rememberMe`)**:
  - `rememberMe: true` (ค่าเริ่มต้น): `maxAge = 30 วัน` (`60 * 60 * 24 * 30`)
  - `rememberMe: false`: Session cookie (หมดอายุเมื่อปิดเบราว์เซอร์)
- **การป้องกัน Email ซ้ำตอนสมัครสมาชิก**:
  - Vendure ส่ง `Success` กลับแบบ silent เพื่อป้องกัน account enumeration แต่ `@vmi/commerce-client` จะทดสอบ `loginCustomer` ทันทีหลังสมัคร; หากเข้าสู่ระบบไม่ได้เพราะรหัสไม่ตรงกับบัญชีเดิม ระบบจะแปลงเป็น `VendureAuthError('EMAIL_EXISTS', 409)` ให้ผู้ใช้ทราบทันที

---

## 3. Next.js BFF API Reference (`/api/auth/*` & `/api/checkout`)

| Endpoint | Method | Auth | Zod Schema (`@vmi/contracts`) | หน้าที่หลัก |
|---|---|---|---|---|
| `/api/auth/me` | `GET` | Optional | — | ตรวจสอบ session จาก cookie และคืน `{ authenticated, customer }` (ล้าง cookie อัตโนมัติถ้า token หมดอายุ) |
| `/api/auth/register` | `POST` | Public | `RegisterSchema` | สมัครสมาชิกใหม่, ตรวจยืนยันรหัสผ่าน (`min 8`), ล็อกอินอัตโนมัติ (หรือแจ้งยืนยันอีเมล), ตั้ง cookie `vmi_auth_token` |
| `/api/auth/login` | `POST` | Public | `LoginSchema` | เข้าสู่ระบบด้วย email + password + `rememberMe`, ตั้ง cookie `vmi_auth_token` |
| `/api/auth/logout` | `POST` | Optional | — | เรียก Vendure `logout` และลบ cookie `vmi_auth_token` (`maxAge: 0`) |
| `/api/auth/profile` | `PATCH` | Required (`401`) | `UpdateProfileSchema` | อัปเดต `firstName`, `lastName`, `phoneNumber` และคืน `customer` ล่าสุด |
| `/api/auth/password` | `POST` | Required (`401`) | `ChangePasswordSchema` | เปลี่ยนรหัสผ่านโดยตรวจ `currentPassword` และความยาว `newPassword` (`8–128` ตัวอักษร) |
| `/api/auth/forgot-password` | `POST` | Public | `ForgotPasswordSchema` | เรียก `requestPasswordReset(emailAddress)` เพื่อสร้าง token รีเซ็ตรหัสผ่าน |
| `/api/auth/reset-password` | `POST` | Public | `ResetPasswordSchema` | ตั้งรหัสผ่านใหม่ด้วย `token` จากลิงก์ `/account?action=reset&token=...` และล็อกอินให้อัตโนมัติ |
| `/api/auth/verify` | `POST` | Public | `VerifyAccountSchema` | ยืนยันอีเมลด้วย `token` จาก `/account?action=verify&token=...` (เมื่อเปิดโหมดยืนยันอีเมล) |
| `/api/auth/addresses` | `POST` | Required (`401`) | `CustomerAddressInputSchema` | บันทึกที่อยู่จัดส่งใหม่ลงบัญชี Vendure (`TH`, `SG`, `CH`, `JP`, `GB`) |
| `/api/auth/addresses/[id]` | `DELETE` | Required (`401`) | — | ลบที่อยู่จัดส่งตาม `id` |
| `/api/checkout` | `POST` | Optional | `CheckoutSchema` | อ่าน `vmi_auth_token` จาก cookie เพื่อผูกคำสั่งซื้อและที่อยู่จัดส่งกับบัญชีลูกค้าที่ล็อกอินอยู่ |

### รูปแบบ Error Response มาตรฐาน

```json
{
  "error": "คำอธิบายข้อผิดพลาดที่อ่านเข้าใจง่าย",
  "code": "INVALID_CREDENTIALS"
}
```

| Error Code (`VendureAuthErrorCode`) | HTTP Status | ความหมาย |
|---|---|---|
| `VALIDATION_ERROR` | `400` | ข้อมูล input ไม่ผ่าน Zod validation หรือ JSON ไม่ถูกต้อง |
| `PASSWORD_INVALID` | `400` | รหัสผ่านไม่ตรงตามนโยบาย หรือ `verify`/`reset` strategy error |
| `TOKEN_INVALID` | `400` | Token สำหรับยืนยันอีเมลหรือรีเซ็ตรหัสผ่านไม่ถูกต้อง/หมดอายุ |
| `UNAUTHORIZED` | `401` | ยังไม่ได้เข้าสู่ระบบ หรือ session token หมดอายุ |
| `INVALID_CREDENTIALS` | `401` (Login) / `400` (Change Password) | อีเมลหรือรหัสผ่านไม่ถูกต้อง |
| `NOT_VERIFIED` | `403` | บัญชียังไม่ผ่านการยืนยันอีเมล (กรณีเปิด `REQUIRE_EMAIL_VERIFICATION=true`) |
| `EMAIL_EXISTS` | `409` | มีบัญชีที่ใช้ email นี้ลงทะเบียนไว้แล้ว |
| `SERVICE_UNAVAILABLE` | `503` | ไม่สามารถเชื่อมต่อ Vendure Shop API (`:3000/shop-api`) |

---

## 4. Vendure GraphQL Mapping (`@vmi/commerce-client`)

ไฟล์ต้นฉบับ: [packages/commerce-client/src/index.ts](../packages/commerce-client/src/index.ts)

| Client Function | Vendure Shop GraphQL Operation | หมายเหตุสำคัญ |
|---|---|---|
| `fetchActiveCustomer` | `query activeCustomer` | ดึงข้อมูลโปรไฟล์ + `addresses` + `orders(take: 20, sort: { createdAt: DESC })` เฉพาะรายการที่ `totalQuantity > 0` พร้อมแปลง `totalWithTax / 100` เป็นบาท (THB) |
| `loginCustomer` | `mutation login` | อ่าน header `vendure-auth-token` แล้วดึง `fetchActiveCustomer` ทันที |
| `registerCustomer` | `mutation registerCustomerAccount` | สมัครแล้วเรียก `loginCustomer` เพื่อคืน session ทันที หรือคืน `{ requiresVerification: true }` หากเปิด verification |
| `verifyCustomerEmail` | `mutation verifyCustomerAccount` | รองรับ `token` และ optional `password` |
| `logoutCustomer` | `mutation logout` | ส่ง Bearer token ไปปิด session ฝั่ง Vendure |
| `updateCustomerProfile` | `mutation updateCustomer` | แก้ไข `firstName`, `lastName`, `phoneNumber` |
| `updateCustomerPassword` | `mutation updateCustomerPassword` | ตรวจ `currentPassword` ก่อนเปลี่ยนเป็น `newPassword` |
| `requestCustomerPasswordReset` | `mutation requestPasswordReset` | ส่งอีเมล/token ผ่าน `EmailPlugin` |
| `resetCustomerPassword` | `mutation resetPassword` | อัปเดตรหัสผ่านใหม่และออก session token ใหม่ |
| `createCustomerAddress` | `mutation createCustomerAddress` | ใช้ `countryCode` ที่เปิดใช้งานแล้วใน Vendure (`TH`, `SG`, `CH`, `JP`, `GB`) |
| `deleteCustomerAddress` | `mutation deleteCustomerAddress` | ลบที่อยู่และคืน `CustomerProfile` ล่าสุด |
| `submitOrderToCommerce` | `mutation addItemToOrder`, `setOrderShippingAddress` | ส่งต่อ `authToken` จาก cookie เพื่อบันทึกที่อยู่และผูก order กับลูกค้าที่ล็อกอิน |

> Timeout ของ `vendureRequest` ตั้งไว้ที่ `8000ms` เพื่อรองรับการ hash รหัสผ่านด้วย bcrypt ในขั้นตอนสมัคร/เข้าสู่ระบบ

---

## 5. Environment Variables & การทดสอบ Email ใน Dev

| ตัวแปร | ใช้ที่ | ค่าเริ่มต้น | คำอธิบาย |
|---|---|---|---|
| `VENDURE_SHOP_API_URL` | `packages/commerce-client` | `http://localhost:3000/shop-api` | Endpoint ของ Vendure Shop API |
| `STOREFRONT_URL` | `backend/src/vendure-config.ts` | `http://localhost:3001` | Base URL สำหรับสร้างลิงก์ยืนยันอีเมลและรีเซ็ตรหัสผ่าน |
| `REQUIRE_EMAIL_VERIFICATION` | `backend/src/vendure-config.ts` | `'false'` (ต้องส่ง `'true'` เพื่อเปิด) | กำหนด `authOptions.requireVerification` ใน Vendure |

### ทดสอบลิงก์อีเมล (Forgot Password / Verify Email) ในโหมด Dev
เมื่อ backend รันด้วย `APP_ENV=dev` (`npm run dev`), `EmailPlugin` จะบันทึกอีเมลลงโฟลเดอร์ `backend/static/email/test-emails` และเปิดหน้าดูอีเมลทดสอบได้ที่:
- **Dev Mailbox**: `http://localhost:3000/mailbox`
- ลิงก์ในอีเมลจะชี้กลับมาที่หน้า `/account`:
  - ยืนยันอีเมล: `http://localhost:3001/account?action=verify&token=<TOKEN>`
  - ตั้งรหัสผ่านใหม่: `http://localhost:3001/account?action=reset&token=<TOKEN>`

---

## 6. การเชื่อมต่อฝั่ง Frontend

1. **`AuthProvider` & `useAuth()`** — [auth-context.tsx](../apps/web/src/features/auth/auth-context.tsx)
   - ครอบอยู่ใน [storefront-providers.tsx](../apps/web/src/components/layout/storefront-providers.tsx)
   - โหลดสถานะจาก `GET /api/auth/me` เมื่อเปิดแอป และเตรียมเมธอด `login`, `register`, `logout`, `refreshCustomer`, `updateProfile`, `changePassword`, `requestPasswordReset`, `resetPassword`, `verifyAccount`, `addAddress`, `removeAddress`
2. **หน้า `/account`** — [account/page.tsx](../apps/web/src/app/account/page.tsx)
   - **สถานะยังไม่ล็อกอิน**: รองรับ Login, Create Account, Forgot Password, Reset Password (`?action=reset&token=...`) และ Verify Email (`?action=verify&token=...`)
   - **สถานะล็อกอินแล้ว**: แบ่ง 3 แท็บ (`Orders & Membership`, `Profile & Addresses`, `Security`) พร้อมรวมประวัติคำสั่งซื้อจาก Vendure และ session
3. **Header & Checkout**
   - [site-header.tsx](../apps/web/src/components/layout/site-header.tsx): แสดงจุดสถานะบนไอคอนบัญชีเมื่อล็อกอินแล้ว
   - [checkout/page.tsx](../apps/web/src/app/checkout/page.tsx): เติมข้อมูลชื่อ, นามสกุล, อีเมล, เบอร์โทร และที่อยู่จัดส่งหลัก (`defaultShippingAddress`) จากบัญชีอัตโนมัติ

---

## 7. คำสั่งตรวจสอบและทดสอบ (Verification Commands)

```bash
# 1. Build Backend (Vendure)
cd backend
npm run build

# 2. ตรวจสอบ TypeScript, ESLint, Unit Tests และ Next.js Production Build
cd vmi-platform
pnpm --filter @vmi/web typecheck
pnpm --filter @vmi/web lint
pnpm --filter @vmi/web test
pnpm --filter @vmi/web build
```

ไฟล์ Unit Test ของระบบสมาชิก: [apps/web/src/__tests__/auth.test.ts](../apps/web/src/__tests__/auth.test.ts) (ทดสอบ `RegisterSchema`, `LoginSchema`, `UpdateProfileSchema`, `ChangePasswordSchema`, `CustomerAddressInputSchema`)

---

## 8. รายการเตรียมความพร้อมก่อนขึ้น Production

- [ ] เปลี่ยนฐานข้อมูล Vendure จาก SQLite เป็น **PostgreSQL** พร้อมระบบ migration (ห้ามใช้ `synchronize: true`)
- [ ] ตั้งค่า **SMTP / Amazon SES / Resend** transport ใน `EmailPlugin` และกำหนด `REQUIRE_EMAIL_VERIFICATION=true` พร้อมตั้ง `STOREFRONT_URL` เป็นโดเมนจริง (`https://...`)
- [ ] ตั้งค่า rate limiting บน `/api/auth/login`, `/api/auth/register`, และ `/api/auth/forgot-password` (ระดับ Cloudflare WAF หรือ Next.js edge/middleware)
- [ ] เปลี่ยน `COOKIE_SECRET` และ `SUPERADMIN_PASSWORD` ใน `backend/.env` ของ production เป็นค่าความลับที่สุ่มอย่างปลอดภัย
- [ ] (ถ้าต้องการ **Sign-in with Google** จริง) ให้ลงทะเบียน Google OAuth 2.0 Client ID และติดตั้ง custom `AuthenticationStrategy` ใน Vendure backend plugin แล้วเชื่อมกับ endpoint `authenticate` ของ Shop API
