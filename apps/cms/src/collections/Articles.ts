import type { CollectionConfig } from 'payload';

const canEditEditorial = ({ req }: { req: { user?: { role?: string } | null } }) =>
  req.user?.role === 'super_admin' ||
  req.user?.role === 'website_admin' ||
  req.user?.role === 'content_editor';

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    useAsTitle: 'titleEn',
  },
  access: {
    read: () => true,
    create: canEditEditorial,
    update: canEditEditorial,
    delete: ({ req }) => req.user?.role === 'super_admin' || req.user?.role === 'website_admin',
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleTh', type: 'text', required: true },
    { name: 'category', type: 'text', required: true },
    { name: 'publishedAt', type: 'date', required: true },
    { name: 'excerptEn', type: 'textarea', required: true },
    { name: 'excerptTh', type: 'textarea', required: true },
    { name: 'bodyEn', type: 'textarea', required: true },
    { name: 'bodyTh', type: 'textarea', required: true },
  ],
};
