import { notFound } from 'next/navigation'

import { ArticleLayout } from '@/components/ArticleLayout'
import { getAllArticles } from '@/lib/articles'
import { createArticleMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
    return (await getAllArticles()).map(({ slug }) => ({ slug }))
}

async function getArticle({ params }: Props) {
    const { slug } = await params
    const articles = await getAllArticles()
    return articles.find((article) => article.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
    return createArticleMetadata(await getArticle(props))
}

export default async function ArticlePage(props: Props) {
    const article = await getArticle(props)
    return <ArticleLayout article={article} />
}
