'use client'

import Giscus from '@giscus/react'
import { useTheme } from 'next-themes'

import { SectionHeading, SurfaceCard } from '@/components/PagePrimitives'

type GiscusProps = React.ComponentProps<typeof Giscus>

const repo = process.env['NEXT_PUBLIC_GISCUS_REPO']
const repoId = process.env['NEXT_PUBLIC_GISCUS_REPO_ID']
const category = process.env['NEXT_PUBLIC_GISCUS_CATEGORY']
const categoryId = process.env['NEXT_PUBLIC_GISCUS_CATEGORY_ID']
const mapping = (process.env['NEXT_PUBLIC_GISCUS_MAPPING'] ??
    'pathname') as GiscusProps['mapping']
const strict = process.env['NEXT_PUBLIC_GISCUS_STRICT'] === '1' ? '1' : '0'
const reactionsEnabled =
    process.env['NEXT_PUBLIC_GISCUS_REACTIONS_ENABLED'] === '0' ? '0' : '1'
const emitMetadata =
    process.env['NEXT_PUBLIC_GISCUS_EMIT_METADATA'] === '1' ? '1' : '0'
const inputPosition =
    process.env['NEXT_PUBLIC_GISCUS_INPUT_POSITION'] === 'bottom' ?
        'bottom'
    :   'top'
const lang = process.env['NEXT_PUBLIC_GISCUS_LANG'] ?? 'en'

export function Comments(): React.ReactElement | null {
    const { resolvedTheme } = useTheme()
    if (!repo || !repoId || !category || !categoryId) return null

    return (
        <section className="border-ctp-surface0/70 mt-16 border-t pt-10">
            <SectionHeading title="Comments" />
            <SurfaceCard className="mt-6 p-4">
                <Giscus
                    repo={repo as GiscusProps['repo']}
                    repoId={repoId}
                    category={category}
                    categoryId={categoryId}
                    mapping={mapping}
                    strict={strict}
                    reactionsEnabled={reactionsEnabled}
                    emitMetadata={emitMetadata}
                    inputPosition={inputPosition}
                    lang={lang}
                    loading="lazy"
                    theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
                />
            </SurfaceCard>
        </section>
    )
}
