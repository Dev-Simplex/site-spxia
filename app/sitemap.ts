import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://spx.ia.br'

  return [
    {
      url: base,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...['chat-spx', 'voxia', 'automacoes', 'consultoria', 'sobre'].map((rota) => ({
      url: `${base}/${rota}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${base}/diagnostico`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    },
    {
      url: `${base}/privacidade`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${base}/termos`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
