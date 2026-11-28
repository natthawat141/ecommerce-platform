import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    cookies: {
      sameSite: 'Lax',
      secure: process.env.PAYLOAD_COOKIE_SECURE === 'true',
    },
  },
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => req.user?.role === 'super_admin',
    update: ({ req, id }) =>
      req.user?.role === 'super_admin' || req.user?.id === id,
    delete: ({ req }) => req.user?.role === 'super_admin',
  },
  fields: [
    {
      name: 'firstName',
      type: 'text',
      required: true,
    },
    {
      name: 'lastName',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'content_editor',
      options: [
        { label: 'Super Admin', value: 'super_admin' },
        { label: 'Website Admin', value: 'website_admin' },
        { label: 'Content Editor', value: 'content_editor' },
      ],
    },
  ],
};
