import type { ExecArgs } from '@medusajs/framework/types';
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from '@medusajs/framework/utils';
import {
  batchVariantImagesWorkflow,
  createCollectionsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createStockLocationsWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateProductsWorkflow,
  updateStoresWorkflow,
} from '@medusajs/medusa/core-flows';

const STOREFRONT_PUBLIC_URL = (
  process.env.STOREFRONT_PUBLIC_URL || 'http://localhost:3001'
).replace(/\/$/, '');

const VMI_COLLECTIONS = [
  { handle: 'signature-reserve', title: 'Signature Reserve' },
  { handle: 'daily-vitality', title: 'Daily Vitality' },
  { handle: 'skin-radiance', title: 'Skin Radiance' },
  { handle: 'cellar-classics', title: 'Cellar Classics' },
  { handle: 'gift-sets', title: 'Gift Sets' },
];

const VMI_PRODUCTS = [
  {
    handle: 'signature-reserve-no-01-cellular-elixir',
    collectionHandle: 'signature-reserve',
    title: 'VMI Cellular Reserve No. 01',
    subtitle: '500 ml · 12-Year Wild Panax & White Truffle',
    description:
      'Flagship cryo-extracted 12-year wild mountain Panax ginseng blended with NAD+ botanical precursors and white truffle polyphenols.',
    sku: 'VMI-SR01-500',
    volume: '500 ml Crystal Bottle',
    priceThb: 5800,
    thumbnailPath: '/images/bottle-master-gold.jpg',
    imagePaths: [
      '/images/bottle-master-gold.jpg',
      '/images/detail-master-gold.jpg',
      '/images/feature-master.jpg',
    ],
  },
  {
    handle: 'nocturne-chronobiology-no-04',
    collectionHandle: 'signature-reserve',
    title: 'VMI Nocturne Restorative No. 04',
    subtitle: '500 ml · Saffron Stigmas & L-Theanine Complex',
    description:
      'Evening restoration infusion featuring Kashmir saffron stigmas, magnesium bisglycinate, and soothing botanical adaptogens.',
    sku: 'VMI-SR04-500',
    volume: '500 ml Smoked Crystal',
    priceThb: 6400,
    thumbnailPath: '/images/bottle-heritage-obsidian.jpg',
    imagePaths: [
      '/images/bottle-heritage-obsidian.jpg',
      '/images/detail-heritage-obsidian.jpg',
      '/images/hero-home.jpg',
    ],
  },
  {
    handle: 'imperial-gold-swiftlet-reserve',
    collectionHandle: 'signature-reserve',
    title: 'VMI Imperial Swiftlet & 24K Gold',
    subtitle: '750 ml · Hand-Harvested Cave Nest & 24K Gold Leaf',
    description:
      'Ultra-rare imperial cellular infusion marrying ethically harvested cave swiftlet sialic glycopeptides with 24K edible gold.',
    sku: 'VMI-GC90-750',
    volume: '750 ml Imperial Carafe',
    priceThb: 12800,
    thumbnailPath: '/images/bottle-master-gold.jpg',
    imagePaths: [
      '/images/bottle-master-gold.jpg',
      '/images/feature-master.jpg',
      '/images/detail-master-gold.jpg',
    ],
  },
  {
    handle: 'daybreak-alpine-cordyceps',
    collectionHandle: 'daily-vitality',
    title: 'VMI Daybreak — Himalayan Cordyceps',
    subtitle: '500 ml · High-Altitude Cordyceps & Sea Buckthorn',
    description:
      'Clean cellular ATP oxygenation elixir harvested above 4,200 m in the Himalayan ridge for sustained daily clarity.',
    sku: 'VMI-DV01-500',
    volume: '500 ml Cobalt Bottle',
    priceThb: 3850,
    thumbnailPath: '/images/bottle-conquest-navy.jpg',
    imagePaths: [
      '/images/bottle-conquest-navy.jpg',
      '/images/detail-conquest-navy.jpg',
      '/images/feature-spirit.jpg',
    ],
  },
  {
    handle: 'peak-uji-tencha-rhodiola',
    collectionHandle: 'daily-vitality',
    title: 'VMI Peak — Uji Tencha & Rhodiola',
    subtitle: '500 ml · First-Flush Kyoto Tencha & Arctic Rhodiola',
    description:
      'Cold-percolated ceremonial shade-grown Uji tencha paired with arctic Rhodiola rosea for calm cognitive focus.',
    sku: 'VMI-DV02-500',
    volume: '500 ml Emerald Bottle',
    priceThb: 3450,
    thumbnailPath: '/images/bottle-spirit-emerald.jpg',
    imagePaths: [
      '/images/bottle-spirit-emerald.jpg',
      '/images/detail-spirit-emerald.jpg',
      '/images/world-laboratory.jpg',
    ],
  },
  {
    handle: 'marine-nordic-collagen-tonic',
    collectionHandle: 'daily-vitality',
    title: 'VMI Marine — Nordic Collagen Tonic',
    subtitle: '500 ml · Micro-Filtered Atlantic Collagen Peptides',
    description:
      'Deep cold-water Nordic marine tripeptides stabilized with bilberry anthocyanins and organic vitamin C.',
    sku: 'VMI-DV08-500',
    volume: '500 ml Cobalt Bottle',
    priceThb: 4200,
    thumbnailPath: '/images/bottle-conquest-navy.jpg',
    imagePaths: [
      '/images/bottle-conquest-navy.jpg',
      '/images/detail-conquest-navy.jpg',
    ],
  },
  {
    handle: 'alpine-oxygenation-elixir',
    collectionHandle: 'daily-vitality',
    title: 'VMI Altitude — Edelweiss & Electrolytes',
    subtitle: '500 ml · Swiss Glacier Botanicals & Trace Minerals',
    description:
      'High-altitude alpine edelweiss extract balanced with ionic trace minerals from crystal spring aquifers.',
    sku: 'VMI-DV12-500',
    volume: '500 ml Emerald Bottle',
    priceThb: 3950,
    thumbnailPath: '/images/bottle-spirit-emerald.jpg',
    imagePaths: [
      '/images/bottle-spirit-emerald.jpg',
      '/images/feature-spirit.jpg',
      '/images/detail-spirit-emerald.jpg',
    ],
  },
  {
    handle: 'pearl-damask-rose-astaxanthin',
    collectionHandle: 'skin-radiance',
    title: 'VMI Pearl — Damask Rose & Astaxanthin',
    subtitle: '500 ml · Natural Astaxanthin & Damask Rose Hydrosol',
    description:
      'Beauty-from-within cellular radiance formula uniting haematococcus astaxanthin and organic Damask rose distillate.',
    sku: 'VMI-RD01-500',
    volume: '500 ml Pearl Bottle',
    priceThb: 4900,
    thumbnailPath: '/images/bottle-primaluna-pearl.jpg',
    imagePaths: [
      '/images/bottle-primaluna-pearl.jpg',
      '/images/detail-primaluna-pearl.jpg',
      '/images/editorial-radiance.jpg',
    ],
  },
  {
    handle: 'radiance-white-mulberry-ceramide',
    collectionHandle: 'skin-radiance',
    title: 'VMI Silk — White Mulberry & Ceramide',
    subtitle: '500 ml · Rice-Derived Phyto-Ceramides & White Mulberry',
    description:
      'Dermal barrier hydration elixir crafted with Japanese rice phyto-ceramides and cold-pressed white mulberry polyphenols.',
    sku: 'VMI-RD06-500',
    volume: '500 ml Pearl Bottle',
    priceThb: 5200,
    thumbnailPath: '/images/bottle-primaluna-pearl.jpg',
    imagePaths: [
      '/images/bottle-primaluna-pearl.jpg',
      '/images/detail-primaluna-pearl.jpg',
      '/images/editorial-radiance.jpg',
    ],
  },
  {
    handle: 'cellar-1924-aged-black-garlic',
    collectionHandle: 'cellar-classics',
    title: 'VMI Cellar — Oak-Aged Black Botanical',
    subtitle: '750 ml · 90-Day Slow-Fermented Black Allium Reserve',
    description:
      'Ninety-day oak-aged fermented black botanical concentrate delivering bio-available S-allyl-cysteine antioxidants.',
    sku: 'VMI-CC01-750',
    volume: '750 ml Obsidian Carafe',
    priceThb: 7900,
    thumbnailPath: '/images/bottle-heritage-obsidian.jpg',
    imagePaths: [
      '/images/bottle-heritage-obsidian.jpg',
      '/images/detail-heritage-obsidian.jpg',
      '/images/world-concierge.jpg',
    ],
  },
  {
    handle: 'grand-classic-silver-needle-pearl',
    collectionHandle: 'cellar-classics',
    title: 'VMI Classic — Silver Needle & Nano-Pearl',
    subtitle: '750 ml · First-Spring Silver Needle Tea & Micronized Pearl',
    description:
      'Delicate silver-needle white tea cold-steeped over 72 hours and harmonized with bio-chelated micronized pearl.',
    sku: 'VMI-CC08-750',
    volume: '750 ml Crystal Carafe',
    priceThb: 8600,
    thumbnailPath: '/images/bottle-master-gold.jpg',
    imagePaths: [
      '/images/bottle-master-gold.jpg',
      '/images/detail-master-gold.jpg',
      '/images/banner-maison.jpg',
    ],
  },
  {
    handle: 'sovereign-ritual-3-bottle-coffret',
    collectionHandle: 'gift-sets',
    title: 'VMI Sovereign 3-Bottle Ritual Set',
    subtitle: '3 × 500 ml · Complete 24-Hour Circadian Coffret',
    description:
      'Presentation coffret housing Daybreak Cordyceps, Pearl Astaxanthin, and Nocturne Restorative No. 04.',
    sku: 'VMI-GS-1500',
    volume: '3 × 500 ml Gift Box',
    priceThb: 14500,
    thumbnailPath: '/images/bottle-coffret-set.jpg',
    imagePaths: [
      '/images/bottle-coffret-set.jpg',
      '/images/detail-coffret-set.jpg',
      '/images/hero-home.jpg',
    ],
  },
];

export default async function seedVmiCatalog({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  const { data: stores } = await query.graph({
    entity: 'store',
    fields: ['id', 'supported_currencies.currency_code', 'supported_currencies.is_default'],
  });
  const store = stores[0];
  if (!store) {
    throw new Error('No store found in Medusa database.');
  }

  const existingCurrencies = (store.supported_currencies ?? [])
    .map(c => c?.currency_code)
    .filter((c): c is string => Boolean(c));

  if (!existingCurrencies.includes('thb')) {
    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: store.id },
        update: {
          supported_currencies: [
            { currency_code: 'thb', is_default: true },
            ...existingCurrencies.map(code => ({
              currency_code: code,
              is_default: false,
            })),
          ],
        },
      },
    });
    logger.info('Added THB as default currency on store.');
  }

  const { data: regions } = await query.graph({
    entity: 'region',
    fields: ['id', 'name', 'currency_code'],
  });
  if (!regions.some(r => r.currency_code === 'thb')) {
    await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: 'Thailand',
            currency_code: 'thb',
            countries: ['th'],
            payment_providers: ['pp_system_default'],
          },
        ],
      },
    });
    try {
      await createTaxRegionsWorkflow(container).run({
        input: [{ country_code: 'th', provider_id: 'tp_system' }],
      });
    } catch {
      // Tax region may already exist
    }
    logger.info('Created Thailand (THB) region.');
  }

  const { data: salesChannels } = await query.graph({
    entity: 'sales_channel',
    fields: ['id', 'name'],
  });
  const { data: shippingProfiles } = await query.graph({
    entity: 'shipping_profile',
    fields: ['id'],
  });
  const { data: stockLocations } = await query.graph({
    entity: 'stock_location',
    fields: ['id', 'name'],
  });

  const salesChannel = salesChannels[0];
  const shippingProfile = shippingProfiles[0];
  if (!salesChannel || !shippingProfile) {
    throw new Error('Missing sales channel or shipping profile.');
  }

  if (!stockLocations.some(loc => loc.name === 'Bangkok Cold-Chain Vault')) {
    const { result: createdLocs } = await createStockLocationsWorkflow(container).run({
      input: {
        locations: [
          {
            name: 'Bangkok Cold-Chain Vault',
            address: {
              address_1: '496-502 Ploenchit Road, Lumphini',
              city: 'Bangkok',
              country_code: 'TH',
              postal_code: '10330',
            },
          },
        ],
      },
    });
    if (createdLocs[0]) {
      await linkSalesChannelsToStockLocationWorkflow(container).run({
        input: {
          id: createdLocs[0].id,
          add: [salesChannel.id],
        },
      });
    }
  }

  const { data: existingCols } = await query.graph({
    entity: 'product_collection',
    fields: ['id', 'handle', 'title'],
  });
  const missingCols = VMI_COLLECTIONS.filter(
    c => !existingCols.some(ec => ec.handle === c.handle),
  );
  if (missingCols.length > 0) {
    await createCollectionsWorkflow(container).run({
      input: {
        collections: missingCols.map(c => ({ title: c.title, handle: c.handle })),
      },
    });
    logger.info(`Created ${missingCols.length} VMI collections.`);
  }

  const { data: allCols } = await query.graph({
    entity: 'product_collection',
    fields: ['id', 'handle'],
  });
  const colByHandle = new Map(allCols.map(c => [c.handle, c.id]));

  const { data: existingProducts } = await query.graph({
    entity: 'product',
    fields: ['id', 'handle'],
  });
  const existingHandles = new Set(existingProducts.map(p => p.handle));

  const missingProducts = VMI_PRODUCTS.filter(p => !existingHandles.has(p.handle));
  if (missingProducts.length > 0) {
    await createProductsWorkflow(container).run({
      input: {
        products: missingProducts.map(p => ({
          title: p.title,
          handle: p.handle,
          subtitle: p.subtitle,
          description: p.description,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: colByHandle.get(p.collectionHandle),
          sales_channels: [{ id: salesChannel.id }],
          thumbnail: `${STOREFRONT_PUBLIC_URL}${p.thumbnailPath}`,
          images: p.imagePaths.map(imgPath => ({
            url: `${STOREFRONT_PUBLIC_URL}${imgPath}`,
          })),
          options: [{ title: 'Bottle Format', values: [p.volume] }],
          variants: [
            {
              title: p.volume,
              sku: p.sku,
              options: { 'Bottle Format': p.volume },
              prices: [
                { amount: p.priceThb, currency_code: 'thb' },
                { amount: Math.round(p.priceThb / 34), currency_code: 'usd' },
              ],
            },
          ],
        })) as never,
      },
    });
    logger.info(`Seeded ${missingProducts.length} VMI Wellness products into Medusa.`);
  } else {
    logger.info('All 12 VMI Wellness products already exist in Medusa.');
  }

  const vmiByHandle = new Map(VMI_PRODUCTS.map(p => [p.handle, p]));
  const forceSyncImages = process.env.FORCE_SYNC_IMAGES === 'true';

  const { data: currentProducts } = await query.graph({
    entity: 'product',
    fields: ['id', 'handle', 'thumbnail', 'images.id', 'images.url'],
  });

  const productsNeedingImages = currentProducts
    .filter(prod => {
      const def = vmiByHandle.get(prod.handle);
      if (!def) return false;
      const existingImages = prod.images ?? [];
      return forceSyncImages || !prod.thumbnail || existingImages.length === 0;
    })
    .map(prod => {
      const def = vmiByHandle.get(prod.handle)!;
      return {
        id: prod.id,
        thumbnail: `${STOREFRONT_PUBLIC_URL}${def.thumbnailPath}`,
        images: def.imagePaths.map(imgPath => ({
          url: `${STOREFRONT_PUBLIC_URL}${imgPath}`,
        })),
      };
    });

  if (productsNeedingImages.length > 0) {
    await updateProductsWorkflow(container).run({
      input: {
        products: productsNeedingImages,
      },
    });
    logger.info(`Synced product images for ${productsNeedingImages.length} VMI products.`);
  }

  const { data: productsWithVariants } = await query.graph({
    entity: 'product',
    fields: ['id', 'handle', 'images.id', 'variants.id'],
  });
  const { data: variantsWithImages } = await query.graph({
    entity: 'variant',
    fields: ['id', 'images.id'],
  });
  const existingVarImgsByVarId = new Map<string, Set<string>>(
    variantsWithImages.map(v => [
      v.id,
      new Set((v.images ?? []).map(img => img?.id).filter((id): id is string => Boolean(id))),
    ]),
  );

  let linkedVariants = 0;
  for (const prod of productsWithVariants) {
    if (!vmiByHandle.has(prod.handle)) continue;
    const productImageIds = (prod.images ?? [])
      .map(img => img?.id)
      .filter((id): id is string => Boolean(id));
    if (productImageIds.length === 0) continue;

    for (const variant of prod.variants ?? []) {
      if (!variant?.id) continue;
      const existingVarImgIds = existingVarImgsByVarId.get(variant.id) ?? new Set<string>();
      const missingImageIds = productImageIds.filter(id => !existingVarImgIds.has(id));
      if (missingImageIds.length > 0) {
        await batchVariantImagesWorkflow(container).run({
          input: {
            variant_id: variant.id,
            add: missingImageIds,
          },
        });
        linkedVariants += 1;
      }
    }
  }
  if (linkedVariants > 0) {
    logger.info(`Linked images to ${linkedVariants} VMI product variants.`);
  }

  const search = container.resolve(Modules.SEARCH);
  const { data: vmiRows } = await query.graph({
    entity: 'product',
    fields: ['id'],
  });
  if (vmiRows.length > 0) {
    await search.ingest({
      name: 'product.created',
      data: vmiRows.map(r => ({ id: r.id })),
    } as never);
  }

  const { data: apiKeys } = await query.graph({
    entity: 'api_key',
    fields: ['id', 'token', 'type', 'title'],
  });
  const pubKey = apiKeys.find(k => k.type === 'publishable');
  if (pubKey?.token) {
    console.log(`VMI_PUBLISHABLE_KEY=${pubKey.token}`);
  }
}
