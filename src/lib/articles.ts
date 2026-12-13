import { glob, readFile } from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'

import { slugifyHeading } from '@/lib/headings'
import { siteName } from '@/lib/site'

export const blog = {
    title: 'Blog',
    description: 'Notes on Django, Python, TypeScript and the tools I use.',
    path: '/articles',
}

interface ArticleDetails {
    title: string
    description: string
    date: string
    tags?: string[]
    is_draft?: boolean
}

interface ArticleHeading {
    id: string
    level: 2 | 3
    title: string
}

const directory = path.join(process.cwd(), 'src/content/articles')

async function loadArticle(filename: string) {
    const slug = path.dirname(filename)
    const { article, default: Content } = (await import(
        `../content/articles/${slug}/page.mdx`
    )) as { article: ArticleDetails; default: React.ComponentType }

    const source = await readFile(path.join(directory, filename), 'utf8')
    // The Markdown starts after the imports and the article export.
    const body = source.match(
        /^export const article = \{[\s\S]*?\};?\s*\n([\s\S]*)/m,
    )?.[1]
    if (body === undefined) {
        throw new Error(`Missing article export in ${filename}`)
    }

    const minutes = Math.max(1, Math.ceil(countReadableWords(body) / 225))
    return {
        ...article,
        author: siteName,
        slug,
        path: `/articles/${slug}` as const,
        readingTime: `${minutes} min read`,
        headings: extractArticleHeadings(body),
        body: body.trim(),
        Content,
    }
}

export type Article = Awaited<ReturnType<typeof loadArticle>>

export const getAllArticles = cache(async () => {
    const files = await Array.fromAsync(glob('*/page.mdx', { cwd: directory }))
    const articles = await Promise.all(files.map(loadArticle))

    return articles
        .filter(
            (article) =>
                process.env.NODE_ENV === 'development' || !article.is_draft,
        )
        .sort((a, b) => b.date.localeCompare(a.date))
})

function countReadableWords(body: string): number {
    const text = body
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<([A-Z][\w.]*)\b[\s\S]*?\/>/g, ' ')
        .replace(/<([A-Z][\w.]*)\b[\s\S]*?<\/\1>/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\[[^\]]+\]\([^)]+\)/g, ' ')
        .replace(/[`*_>#{}[\]().,:;!?/\\|-]/g, ' ')

    return text.match(/[A-Za-z0-9]+(?:'[A-Za-z0-9]+)?/g)?.length ?? 0
}

function extractArticleHeadings(source: string): Array<ArticleHeading> {
    const bodyWithoutCode = source.replace(/```[\s\S]*?```/g, '')
    const seenIds = new Map<string, number>()

    return [...bodyWithoutCode.matchAll(/^(##|###)\s+(.+)$/gm)].map((match) => {
        const level = match[1] === '##' ? 2 : 3
        const title = cleanHeadingText(match[2] ?? '')
        const baseId = slugifyHeading(title)
        const count = seenIds.get(baseId) ?? 0
        seenIds.set(baseId, count + 1)

        return {
            id: count === 0 ? baseId : `${baseId}-${count + 1}`,
            level,
            title,
        }
    })
}

function cleanHeadingText(value: string): string {
    return value
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/<[^>]+>/g, '')
        .replace(/[`*_~]/g, '')
        .trim()
}
