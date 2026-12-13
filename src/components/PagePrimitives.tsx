import clsx from 'clsx'
import Link from 'next/link'
import type { Route } from 'next'

export function SectionHeading({
    eyebrow,
    title,
    description,
    id,
    className,
}: {
    eyebrow?: string
    title: string
    description?: string
    id?: string
    className?: string | undefined
}): React.ReactElement {
    return (
        <div className={className}>
            {eyebrow && (
                <p className="text-ctp-blue dark:text-ctp-pink text-xs font-semibold tracking-widest uppercase">
                    {eyebrow}
                </p>
            )}
            <h2
                id={id}
                className={clsx(
                    'text-ctp-text text-xl font-semibold tracking-tight',
                    eyebrow && 'mt-2',
                )}
            >
                {title}
            </h2>
            {description && (
                <p className="text-ctp-subtext1 mt-3 max-w-2xl text-sm">
                    {description}
                </p>
            )}
        </div>
    )
}

export function SurfaceCard({
    as,
    className,
    children,
    interactive = false,
    href,
    variant = 'default',
}: {
    as?: React.ElementType
    className?: string | undefined
    children: React.ReactNode
    interactive?: boolean
    href?: Route | string
    variant?: 'default' | 'ghost'
}): React.ReactElement {
    const isLink = typeof href !== 'undefined'
    const Component = as ?? 'div'

    const card = (
        <Component
            className={clsx(
                'relative rounded-2xl transition-colors duration-300',
                variant === 'default' && 'theme-panel',
                variant === 'ghost' &&
                    'border border-transparent bg-transparent',
                interactive &&
                    'theme-panel-interactive motion-safe:hover:-translate-y-1',
                className,
            )}
        >
            {children}
        </Component>
    )

    if (isLink) {
        return (
            <Link
                href={href as Route}
                className="theme-focus group block rounded-2xl h-full"
            >
                {card}
            </Link>
        )
    }

    return card
}

export function Pill({
    className,
    children,
}: {
    className?: string | undefined
    children: React.ReactNode
}): React.ReactElement {
    return (
        <span
            className={clsx(
                'theme-pill text-ctp-subtext1 inline-flex rounded-lg px-2.5 py-1.5 text-xs font-medium',
                className,
            )}
        >
            {children}
        </span>
    )
}
