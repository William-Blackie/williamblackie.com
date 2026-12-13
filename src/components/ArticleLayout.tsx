import Link from 'next/link'

import { Comments } from '@/components/Comments'
import { Container } from '@/components/Container'
import {
    ArrowLeftIcon,
    CalendarIcon,
    ClockIcon,
} from '@/components/GeneralIcons'
import { JsonLd } from '@/components/JsonLd'
import { Pill } from '@/components/PagePrimitives'
import { Prose } from '@/components/Prose'
import { TableOfContents } from '@/components/TableOfContents'
import { getAllArticles, type Article } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { createArticleSchema } from '@/lib/metadata'

export function ArticleMeta({ article }: { article: Article }) {
    return (
        <div className="text-ctp-subtext1 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                <time dateTime={article.date}>{formatDate(article.date)}</time>
            </span>
            <span className="inline-flex items-center gap-2">
                <ClockIcon className="h-4 w-4" />
                {article.readingTime}
            </span>
        </div>
    )
}

export function ArticleTags({ article }: { article: Article }) {
    if (!article.tags?.length) return null

    return (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Article topics">
            {article.tags.map((tag) => (
                <li key={tag}>
                    <Pill>{tag}</Pill>
                </li>
            ))}
        </ul>
    )
}

async function ArticleNavigation({ article }: { article: Article }) {
    const articles = await getAllArticles()
    if (articles.length < 2) return null

    const index = articles.findIndex(({ slug }) => slug === article.slug)
    const newer = articles[index - 1]
    const older = articles[index + 1]

    return (
        <nav
            aria-label="Article navigation"
            className="border-ctp-surface0/70 mt-16 grid gap-4 border-t pt-8 text-sm sm:grid-cols-2"
        >
            {newer && (
                <Link
                    className="theme-link theme-focus"
                    href={newer.path}
                    rel="prev"
                >
                    <span className="text-ctp-subtext1 block">
                        Newer article
                    </span>
                    {newer.title}
                </Link>
            )}
            {older && (
                <Link
                    className="theme-link theme-focus sm:col-start-2 sm:text-right"
                    href={older.path}
                    rel="next"
                >
                    <span className="text-ctp-subtext1 block">
                        Older article
                    </span>
                    {older.title}
                </Link>
            )}
        </nav>
    )
}

export function ArticleLayout({ article }: { article: Article }) {
    const { Content, headings } = article
    return (
        <Container className="mt-12 lg:mt-20">
            <JsonLd
                id={`article-schema-${article.slug}`}
                data={createArticleSchema(article)}
            />
            <Link
                href="/articles"
                className="theme-focus text-ctp-subtext1 hover:text-ctp-blue dark:hover:text-ctp-pink inline-flex items-center gap-2 text-sm font-medium transition"
            >
                <ArrowLeftIcon className="h-4 w-4 stroke-current" />
                Blog
            </Link>
            <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_minmax(auto,16rem)] lg:items-start lg:gap-x-12">
                <article className="min-w-0">
                    <header>
                        <ArticleMeta article={article} />
                        <h1 className="text-ctp-text mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
                            {article.title}
                        </h1>
                        <p className="text-ctp-subtext1 mt-5 text-lg leading-relaxed sm:text-xl">
                            {article.description}
                        </p>
                        <ArticleTags article={article} />
                        <TableOfContents
                            headings={headings}
                            className="mt-10 lg:hidden"
                            collapsible
                        />
                    </header>
                    <Prose className="mt-12">
                        <Content />
                    </Prose>
                    <ArticleNavigation article={article} />
                    {!article.is_draft && <Comments />}
                </article>
                <aside className="hidden lg:sticky lg:top-24 lg:block">
                    <TableOfContents headings={headings} />
                </aside>
            </div>
        </Container>
    )
}
