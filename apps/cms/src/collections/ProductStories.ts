import type { CollectionConfig } from 'payload';

/**
 * Editorial formulation stories & origin dossiers owned by Payload CMS.
 * Commerce pricing, inventory, and orders remain strictly in commerce_db.
 */
export const ProductStories: CollectionConfig = {
  slug: 'product-stories',
  admin: {
    useAsTitle: 'titleEn',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'commerceHandle',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'commerceProductSku',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'titleEn',
      type: 'text',
      required: true,
    },
    {
      name: 'titleTh',
      type: 'text',
      required: true,
    },
    {
      name: 'extractionStoryEn',
      type: 'textarea',
      required: true,
    },
    {
      name: 'extractionStoryTh',
      type: 'textarea',
      required: true,
    },
    {
      name: 'originNarrativeEn',
      type: 'text',
      required: true,
    },
    {
      name: 'originNarrativeTh',
      type: 'text',
      required: true,
    },
  ],
};
