import type { GlobalConfig } from 'payload';

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
    update: ({ req }) =>
      req.user?.role === 'super_admin' || req.user?.role === 'website_admin',
  },
  fields: [
    {
      name: 'brandMottoEn',
      type: 'text',
      defaultValue: 'Longevity, elevated.',
    },
    {
      name: 'brandMottoTh',
      type: 'text',
      defaultValue: 'ศาสตร์แห่งการฟื้นฟูระดับเซลล์',
    },
    {
      name: 'heroHeadlineEn',
      type: 'text',
      defaultValue: 'VMI Cellular Reserve No. 01',
    },
    {
      name: 'heroHeadlineTh',
      type: 'text',
      defaultValue: 'VMI เซลลูลาร์ รีเสิร์ฟ No. 01',
    },
    {
      name: 'conciergeEmail',
      type: 'email',
      defaultValue: 'concierge@vmi-wellness.com',
    },
    {
      name: 'conciergeLineId',
      type: 'text',
      defaultValue: '@VMIWellness',
    },
    {
      name: 'announcementEnabled',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
};
