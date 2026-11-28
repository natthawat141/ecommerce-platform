import { describe, expect, it } from 'vitest';
import {
  ChangePasswordSchema,
  CustomerAddressInputSchema,
  LoginSchema,
  RegisterSchema,
  UpdateProfileSchema,
} from '@vmi/contracts';

describe('VMI Auth & Customer Contracts', () => {
  it('accepts valid member registration payloads', () => {
    const res = RegisterSchema.safeParse({
      firstName: 'Niran',
      lastName: 'Chaiyaporn',
      email: 'niran@example.com',
      phoneNumber: '+66 81 234 5678',
      password: 'VmiPassword2026!',
      confirmPassword: 'VmiPassword2026!',
    });
    expect(res.success).toBe(true);
  });

  it('rejects mismatched passwords, short passwords, and invalid emails on registration', () => {
    const mismatch = RegisterSchema.safeParse({
      firstName: 'Niran',
      lastName: 'Chaiyaporn',
      email: 'niran@example.com',
      password: 'VmiPassword2026!',
      confirmPassword: 'DifferentPassword1',
    });
    expect(mismatch.success).toBe(false);

    const shortPass = RegisterSchema.safeParse({
      firstName: 'Niran',
      lastName: 'Chaiyaporn',
      email: 'niran@example.com',
      password: 'short',
      confirmPassword: 'short',
    });
    expect(shortPass.success).toBe(false);

    const badEmail = RegisterSchema.safeParse({
      firstName: 'Niran',
      lastName: 'Chaiyaporn',
      email: 'not-an-email',
      password: 'VmiPassword2026!',
      confirmPassword: 'VmiPassword2026!',
    });
    expect(badEmail.success).toBe(false);
  });

  it('validates login, profile update, change password, and address schemas', () => {
    const login = LoginSchema.safeParse({
      email: 'member@example.com',
      password: 'VmiPassword2026!',
    });
    expect(login.success).toBe(true);
    if (login.success) {
      expect(login.data.rememberMe).toBe(true);
    }

    expect(
      UpdateProfileSchema.safeParse({
        firstName: 'Niran',
        lastName: 'Chaiyaporn',
      }).success,
    ).toBe(true);

    expect(
      ChangePasswordSchema.safeParse({
        currentPassword: 'OldPassword1',
        newPassword: 'NewPassword2026',
        confirmNewPassword: 'MismatchPassword',
      }).success,
    ).toBe(false);

    expect(
      CustomerAddressInputSchema.safeParse({
        fullName: 'Niran Chaiyaporn',
        streetLine1: '999 Ploenchit Road',
        city: 'Pathum Wan',
        province: 'Bangkok',
        postalCode: '10330',
        countryCode: 'TH',
      }).success,
    ).toBe(true);
  });
});