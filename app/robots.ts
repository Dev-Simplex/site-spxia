import type { MetadataRoute } from 'next'

import { PREVIA } from '@/lib/site/contato'

export default function robots(): MetadataRoute.Robots {
  // A prévia fica fora dos buscadores.
  if (PREVIA) return { rules: [{ userAgent: '*', disallow: '/' }] }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/login', '/checkout', '/redefinir-senha'],
      },
    ],
    sitemap: 'https://spx.ia.br/sitemap.xml',
  }
}
