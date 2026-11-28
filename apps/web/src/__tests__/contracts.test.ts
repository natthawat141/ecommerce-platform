import { describe, expect, it } from 'vitest';
import { CheckoutSchema } from '@vmi/contracts';
import { vmiTokens } from '@vmi/design-tokens';
import { PRODUCTS, formatThb } from '@/features/catalog/catalog-data';

describe('VMI Catalog & Checkout Contracts', () => {
  it('enforces all 12 wellness bottles and variants are priced strictly > 3,000 THB', () => {
    expect(PRODUCTS).toHaveLength(12);
    for (const product of PRODUCTS) {
      expect(product.variants.length).toBeGreaterThan(0);
      for (const variant of product.variants) {
        expect(variant.priceThb).toBeGreaterThanOrEqual(vmiTokens.currency.minPriceThb);
      }
    }
  });

  it('formats THB pricing cleanly', () => {
    expect(formatThb(5800, 'THB')).toContain('5,800.00');
  });

  it('validates a valid Direct Bank PromptPay checkout payload', () => {
    const valid = CheckoutSchema.safeParse({
      firstName: 'Arthit',
      lastName: 'Vongvanich',
      email: 'arthit@vmi-wellness.com',
      phone: '+66818001924',
      addressLine1: '496 Ploenchit Road',
      district: 'Pathum Wan',
      province: 'Bangkok',
      postalCode: '10330',
      countryCode: 'TH',
      shippingMethodId: 'chilled-standard',
      paymentMethod: 'promptpay-direct',
      items: [
        {
          productId: 'vmi-sr-01',
          variantId: 'vmi-sr-01-500',
          sku: 'VMI-SR01-500',
          name: 'VMI Cellular Reserve No. 01',
          unitPriceThb: 5800,
          quantity: 1,
        },
      ],
    });
    expect(valid.success).toBe(true);
  });

  it('rejects invalid email and empty cart', () => {
    const invalid = CheckoutSchema.safeParse({
      firstName: 'A',
      lastName: 'B',
      email: 'not-an-email',
      phone: '123',
      addressLine1: 'x',
      district: 'x',
      province: 'x',
      postalCode: '10',
      countryCode: 'TH',
      shippingMethodId: 'chilled-standard',
      paymentMethod: 'promptpay-direct',
      items: [],
    });
    expect(invalid.success).toBe(false);
  });
});
