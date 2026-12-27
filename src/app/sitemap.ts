import type { MetadataRoute } from 'next';
import { SITE_URL, publishedTemplates, publishedPrompts, workflows } from '@/lib/catalog';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const bilingualPairs = [
    ['/', '/zh/'],
    ['/templates/', '/zh/templates/'],
    ['/workflows/', '/zh/workflows/'],
    ['/tools/bilingual-srt-tool/', '/zh/tools/bilingual-srt-tool/'],
    ['/tools/srt-pace-checker/', '/zh/tools/srt-pace-checker/'],
    ['/tools/srt-line-splitter/', '/zh/tools/srt-line-splitter/'],
    ['/tools/script-duration-calculator/', '/zh/tools/script-duration-calculator/'],
    ['/tools/remotion-timing-calculator/', '/zh/tools/remotion-timing-calculator/'],
  ];

  const staticRoutes: MetadataRoute.Sitemap = bilingualPairs.flatMap(([en, zh]) => [
    {
      url: `${SITE_URL}${en}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: en === '/' ? 1.0 : 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}${en}`,
          'zh-Hans': `${SITE_URL}${zh}`,
          'x-default': `${SITE_URL}${en}`,
        },
      },
    },
    {
      url: `${SITE_URL}${zh}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: zh === '/zh/' ? 0.95 : 0.85,
      alternates: {
        languages: {
          en: `${SITE_URL}${en}`,
          'zh-Hans': `${SITE_URL}${zh}`,
          'x-default': `${SITE_URL}${en}`,
        },
      },
    },
  ]);

  const promptIndex: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/prompts/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];

  const templateRoutes: MetadataRoute.Sitemap = publishedTemplates.map((t) => ({
    url: `${SITE_URL}/templates/${t.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const workflowRoutes: MetadataRoute.Sitemap = workflows.map((w) => ({
    url: `${SITE_URL}/workflows/${w.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const promptRoutes: MetadataRoute.Sitemap = publishedPrompts.map((p) => ({
    url: `${SITE_URL}/prompts/${p.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...promptIndex, ...templateRoutes, ...workflowRoutes, ...promptRoutes];
}
