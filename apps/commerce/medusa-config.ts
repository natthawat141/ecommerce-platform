import { loadEnv, defineConfig } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    cookieOptions: {
      secure: process.env.MEDUSA_COOKIE_SECURE === 'true',
      sameSite: process.env.MEDUSA_COOKIE_SECURE === 'true' ? 'none' : 'lax',
    },
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    }
  },
  modules: [
    ...(process.env.MEDUSA_PUBLIC_URL
      ? [
          {
            resolve: '@medusajs/medusa/file',
            options: {
              providers: [
                {
                  resolve: '@medusajs/medusa/file-local',
                  id: 'local',
                  options: {
                    backend_url: `${process.env.MEDUSA_PUBLIC_URL.replace(/\/$/, '')}/static`,
                  },
                },
              ],
            },
          },
        ]
      : []),
  ],
})
