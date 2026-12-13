import { type MetadataRoute } from 'next'
import { getAllArticles } from '@/lib/articles'
import { absoluteUrl, siteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const articles = await getAllArticles()

    const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
        url: absoluteUrl(article.path),
        lastModified: new Date(article.date),
        changeFrequency: 'monthly',
        priority: 0.8,
    }))

    return [
        {
            url: siteUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1.0,
        },
        {
            url: absoluteUrl('/about'),
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: absoluteUrl('/articles'),
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: absoluteUrl('/projects'),
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: absoluteUrl('/tech'),
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        ...articleEntries,
    ]
}
