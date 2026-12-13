import { ArticleMeta, ArticleTags } from '@/components/ArticleLayout'
import { Card } from '@/components/Card'
import { RssIcon } from '@/components/GeneralIcons'
import { JsonLd } from '@/components/JsonLd'
import { SimpleLayout } from '@/components/SimpleLayout'
import { blog, getAllArticles, type Article } from '@/lib/articles'
import { createPageMetadata, createPageSchema } from '@/lib/metadata'
import { absoluteUrl } from '@/lib/site'

export const metadata = createPageMetadata(blog)

function ArticlePreview({
    article,
    featured = false,
}: {
    article: Article
    featured?: boolean
}) {
    return (
        <Card
            as="article"
            href={article.path}
            className={featured ? 'sm:p-8' : ''}
        >
            <ArticleMeta article={article} />
            <Card.Title
                as="h2"
                className={
                    featured ? 'mt-4 text-2xl sm:text-3xl' : 'mt-3 text-xl'
                }
            >
                {article.title}
            </Card.Title>
            <Card.Description className="mt-3">
                {article.description}
            </Card.Description>
            <ArticleTags article={article} />
            <Card.Cta>Read article</Card.Cta>
        </Card>
    )
}

function Topics({ articles }: { articles: Article[] }) {
    const counts = new Map<string, number>()
    for (const { tags } of articles) {
        for (const tag of tags ?? []) {
            counts.set(tag, (counts.get(tag) ?? 0) + 1)
        }
    }
    if (!counts.size) return null

    const topics = [...counts].sort(
        ([a, countA], [b, countB]) => countB - countA || a.localeCompare(b),
    )

    return (
        <aside className="lg:border-ctp-surface0/70 lg:sticky lg:top-24 lg:border-l lg:pl-8">
            <h2 className="text-ctp-text text-sm font-semibold">Topics</h2>
            <ul className="divide-ctp-surface0/70 mt-4 divide-y text-sm">
                {topics.map(([tag, count]) => (
                    <li
                        key={tag}
                        className="text-ctp-subtext1 flex justify-between gap-4 py-3"
                    >
                        {tag}
                        <span className="text-ctp-text font-medium">
                            {count}
                        </span>
                    </li>
                ))}
            </ul>
        </aside>
    )
}

export default async function Articles() {
    const articles = await getAllArticles()
    const schema = createPageSchema({
        ...blog,
        type: 'CollectionPage',
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: articles.length,
            itemListElement: articles.map((article, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: absoluteUrl(article.path),
                name: article.title,
                description: article.description,
            })),
        },
    })

    return (
        <>
            <JsonLd id="articles-page-schema" data={schema} />
            <SimpleLayout
                title={blog.title}
                intro={
                    articles.length ?
                        blog.description
                    :   "I'm still working on my first post."
                }
            >
                <a
                    className="theme-link theme-focus inline-flex items-center gap-2 text-sm"
                    href="/feed.xml"
                >
                    <RssIcon className="h-4 w-4" />
                    RSS feed
                </a>
                {articles.length > 0 && (
                    <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-x-16">
                        <ol
                            className="grid grid-cols-1 gap-6 md:grid-cols-2"
                            aria-label="Articles"
                        >
                            {articles.map((article, index) => (
                                <li
                                    key={article.slug}
                                    className="first:md:col-span-2"
                                >
                                    <ArticlePreview
                                        article={article}
                                        featured={index === 0}
                                    />
                                </li>
                            ))}
                        </ol>
                        <Topics articles={articles} />
                    </div>
                )}
            </SimpleLayout>
        </>
    )
}
