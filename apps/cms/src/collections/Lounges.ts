import type { CollectionConfig } from 'payload';

const canEditEditorial = ({ req }: { req: { user?: { role?: string } | null } }) =>
  req.user?.role === 'super_admin' ||
  req.user?.role === 'website_admin' ||
  req.user?.role === 'content_editor';

export const Lounges: CollectionConfig = {
  slug: 'lounges',
  admin: {
    useAsTitle: 'nameEn',
  },
  access: {
    read: () => true,
    create: canEditEditorial,
    update: canEditEditorial,
    delete: ({ req }) => req.user?.role === 'super_admin' || req.user?.role === 'website_admin',
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'nameEn', type: 'text', required: true },
    { name: 'nameTh', type: 'text', required: true },
    { name: 'city', type: 'text', required: true },
    { name: 'addressEn', type: 'textarea', required: true },
    { name: 'addressTh', type: 'textarea', required: true },
    { name: 'hoursEn', type: 'text', required: true },
    { name: 'hoursTh', type: 'text', required: true },
    { name: 'conciergePhone', type: 'text', required: true },
    { name: 'appointmentUrl', type: 'text', required: true },
  ],
};
