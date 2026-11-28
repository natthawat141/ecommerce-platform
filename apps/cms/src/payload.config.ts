import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { Articles } from './collections/Articles';
import { Lounges } from './collections/Lounges';
import { Media } from './collections/Media';
import { ProductStories } from './collections/ProductStories';
import { Users } from './collections/Users';
import { SiteSettings } from './globals/SiteSettings';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const extraOrigins = (process.env.PAYLOAD_ALLOWED_ORIGINS ?? '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = [
  'http://127.0.0.1:3002',
  'http://localhost:3002',
  ...extraOrigins,
  ...(process.env.NEXT_PUBLIC_SERVER_URL ? [process.env.NEXT_PUBLIC_SERVER_URL] : []),
];

const csrfOrigins = (process.env.PAYLOAD_CSRF_ORIGINS ?? '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

export default buildConfig({
  serverURL: process.env.PAYLOAD_SERVER_URL || '',
  cors: allowedOrigins,
  csrf: csrfOrigins,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  routes: {
    admin: '/admin',
    api: '/api',
  },
  collections: [Users, Media, ProductStories, Lounges, Articles],
  globals: [SiteSettings],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'change-me-in-env',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.PAYLOAD_DATABASE_URL || process.env.DATABASE_URL || '',
    },
    push: true,
  }),
  sharp,
});
