import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { pt } from '@payloadcms/translations/languages/pt'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Categories } from './collections/Categories'
import { Collections as CollectionsPayload } from './collections/Collections'
import { Contacts } from './collections/Contacts'
import { CustomOrders } from './collections/CustomOrders'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { Testimonials } from './collections/Testimonials'
import { SiteSettings } from './globals/SiteSettings'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeLogin: ['./payload/components/AdminLoginIntro'],
      graphics: {
        Logo: './payload/components/AdminLogo',
      },
    },
    meta: {
      titleSuffix: ' - PetitCrochet Admin',
      icons: {
        icon: '/images/petit-crochet-logo.png',
      },
    },
  },
  collections: [
    Users,
    Products,
    CollectionsPayload,
    Categories,
    CustomOrders,
    Contacts,
    Testimonials,
    Media,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  i18n: {
    fallbackLanguage: 'pt',
    supportedLanguages: {
      pt,
    },
  },
  secret: process.env.PAYLOAD_SECRET || 'default-secret-change-me',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  upload: {
    limits: {
      fileSize: 10_000_000, // 10MB
    },
  },
})
