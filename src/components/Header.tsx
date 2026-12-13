'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { useRef } from 'react'
import { useTheme } from 'next-themes'
import clsx from 'clsx'
import { usePathname } from 'next/navigation'

import { Container } from '@/components/Container'
import avatarImage from '@/static/imgs/photos/sam-wedding.jpg'
import {
    CloseIcon,
    ChevronDownIcon,
    MoonIcon,
    SunIcon,
} from '@/components/GeneralIcons'
import { useHeaderScroll, useMounted } from '@/hooks/useHeaderScroll'

const links = [
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/articles', label: 'Blog' },
    { href: '/tech', label: 'Tech' },
] as const

function MobileNavigation() {
    const menu = useRef<HTMLDialogElement>(null)

    return (
        <div className="pointer-events-auto md:hidden">
            <button
                type="button"
                aria-haspopup="dialog"
                aria-controls="mobile-navigation"
                className="theme-focus theme-float group text-ctp-text hover:border-ctp-blue/40 dark:hover:border-ctp-pink/40 flex items-center rounded-full px-4 py-2 text-sm font-medium"
                onClick={() => menu.current?.showModal()}
            >
                Menu
                <ChevronDownIcon className="stroke-ctp-subtext1 group-hover:stroke-ctp-blue dark:group-hover:stroke-ctp-pink ml-3 h-auto w-2" />
            </button>
            <dialog
                ref={menu}
                id="mobile-navigation"
                aria-label="Navigation"
                closedby="any"
                className="theme-panel backdrop:bg-ctp-crust/40 dark:backdrop:bg-ctp-crust/75 fixed inset-x-4 top-8 mx-auto mt-0 w-[calc(100%-2rem)] rounded-3xl p-8 backdrop:backdrop-blur-sm"
            >
                <div className="flex flex-row-reverse items-center justify-between">
                    <button
                        type="button"
                        aria-label="Close menu"
                        className="theme-focus -m-1 rounded-md p-1"
                        onClick={() => menu.current?.close()}
                    >
                        <CloseIcon className="text-ctp-subtext1 h-6 w-6" />
                    </button>
                    <span className="text-ctp-subtext1 text-sm font-medium">
                        Navigation
                    </span>
                </div>
                <nav className="mt-6">
                    <ul className="divide-ctp-surface0 text-ctp-text -my-2 divide-y text-base">
                        {links.map(({ href, label }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className="theme-focus hover:text-ctp-blue dark:hover:text-ctp-pink block rounded-md py-2 transition-colors duration-300"
                                    onClick={() => menu.current?.close()}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </dialog>
        </div>
    )
}

function NavItem({
    href,
    children,
}: {
    href: Route
    children: React.ReactNode
}): React.ReactElement {
    const pathname = usePathname()
    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    return (
        <li>
            <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                    'theme-focus relative block rounded-full px-3 py-2 transition-colors duration-300',
                    isActive ?
                        'text-ctp-text font-semibold'
                    :   'hover:text-ctp-blue dark:hover:text-ctp-pink',
                )}
            >
                <span className="relative z-10 block">{children}</span>
                {isActive && (
                    <span
                        aria-hidden="true"
                        className="from-ctp-blue/0 via-ctp-blue/45 to-ctp-blue/0 dark:from-ctp-pink/0 dark:via-ctp-pink/40 dark:to-ctp-pink/0 absolute inset-x-1 -bottom-px h-px bg-linear-to-r"
                    />
                )}
            </Link>
        </li>
    )
}

function DesktopNavigation(
    props: React.ComponentPropsWithoutRef<'nav'>,
): React.ReactElement {
    return (
        <nav {...props}>
            <ul className="theme-float text-ctp-text flex rounded-full px-3 text-sm font-medium">
                {links.map(({ href, label }) => (
                    <NavItem key={href} href={href}>
                        {label}
                    </NavItem>
                ))}
            </ul>
        </nav>
    )
}

function ThemeToggle(): React.ReactElement {
    const { resolvedTheme, setTheme } = useTheme()
    const mounted = useMounted()

    function toggleTheme(): void {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
    }

    const isLight = resolvedTheme !== 'dark'
    const label = isLight ? 'Latte (light)' : 'Mocha (dark)'
    const nextLabel = isLight ? 'Mocha (dark)' : 'Latte (light)'

    return (
        <button
            type="button"
            aria-label={
                mounted ?
                    `Current: ${label}. Click for ${nextLabel}`
                :   'Toggle theme'
            }
            title={mounted ? `Catppuccin ${label}` : undefined}
            className="theme-focus theme-float group hover:border-ctp-blue/50 dark:hover:border-ctp-pink/50 flex h-10 w-10 items-center justify-center rounded-full transition hover:cursor-pointer motion-safe:hover:scale-110 motion-safe:hover:rotate-15 motion-safe:active:scale-90 motion-safe:active:-rotate-15"
            onClick={toggleTheme}
        >
            {mounted ?
                isLight ?
                    <SunIcon className="fill-ctp-yellow stroke-ctp-subtext1 group-hover:fill-ctp-peach group-hover:stroke-ctp-blue dark:group-hover:stroke-ctp-pink h-6 w-6 transition-all duration-300" />
                :   <MoonIcon className="fill-ctp-lavender stroke-ctp-subtext1 group-hover:stroke-ctp-blue dark:group-hover:stroke-ctp-pink h-6 w-6 transition-all duration-300" />

            :   <SunIcon className="fill-ctp-yellow stroke-ctp-subtext1 h-6 w-6" />
            }
        </button>
    )
}

function AvatarContainer({
    className,
    ...props
}: React.ComponentPropsWithoutRef<'div'>): React.ReactElement {
    return (
        <div
            className={clsx(
                className,
                'theme-float h-10 w-10 rounded-full p-0.5',
            )}
            {...props}
        />
    )
}

function Avatar({
    large = false,
    className,
    ...props
}: Omit<React.ComponentPropsWithoutRef<typeof Link>, 'href'> & {
    large?: boolean
}): React.ReactElement {
    return (
        <Link
            href="/"
            prefetch={false}
            aria-label="Home"
            className={clsx(
                className,
                'theme-focus pointer-events-auto rounded-full',
            )}
            {...props}
        >
            <Image
                src={avatarImage}
                alt=""
                loading="eager"
                fetchPriority="low"
                sizes={large ? '(min-width: 768px) 4rem, 2.25rem' : '2.25rem'}
                className={clsx(
                    'avatar-image bg-ctp-surface0 rounded-full object-cover',
                    large ? 'h-16 w-16' : 'h-9 w-9',
                )}
            />
        </Link>
    )
}

export function Header(): React.ReactElement {
    const { headerRef, avatarRef, isHomePage } = useHeaderScroll()

    return (
        <>
            <header
                className="pointer-events-none relative z-50 flex flex-none flex-col"
                style={{
                    height: 'var(--header-height)',
                    marginBottom: 'var(--header-mb)',
                }}
            >
                {isHomePage && (
                    <>
                        <div
                            ref={avatarRef}
                            className="order-last mt-[calc(--spacing(16)-(--spacing(3)))] max-md:hidden"
                        />
                        <Container
                            className="top-0 order-last -mb-3 pt-3 max-md:hidden"
                            style={{
                                position:
                                    'var(--header-position)' as React.CSSProperties['position'],
                            }}
                        >
                            <div
                                className="top-(--avatar-top,--spacing(3)) w-full"
                                style={{
                                    position:
                                        'var(--header-inner-position)' as React.CSSProperties['position'],
                                }}
                            >
                                <div className="relative">
                                    <AvatarContainer
                                        className="absolute top-3 left-0 origin-left transition-opacity"
                                        style={{
                                            opacity:
                                                'var(--avatar-border-opacity, 0)',
                                            transform:
                                                'var(--avatar-border-transform)',
                                        }}
                                    />
                                    <Avatar
                                        large
                                        className="block h-16 w-16 origin-left"
                                        style={{
                                            transform:
                                                'var(--avatar-image-transform)',
                                        }}
                                    />
                                </div>
                            </div>
                        </Container>
                    </>
                )}
                <div
                    ref={headerRef}
                    className="top-0 z-10 h-16 pt-6 max-md:h-12 max-md:pt-2"
                    style={{
                        position:
                            'var(--header-position)' as React.CSSProperties['position'],
                    }}
                >
                    <Container
                        className="top-(--header-top,--spacing(6)) max-md:top-(--header-top,--spacing(2)) w-full"
                        style={{
                            position:
                                'var(--header-inner-position)' as React.CSSProperties['position'],
                        }}
                    >
                        <div className="relative flex gap-4">
                            <div className="flex flex-1">
                                <AvatarContainer
                                    className={clsx(isHomePage && 'md:hidden')}
                                >
                                    <Avatar />
                                </AvatarContainer>
                            </div>
                            <div className="flex flex-1 justify-end md:justify-center">
                                <MobileNavigation />
                                <DesktopNavigation className="pointer-events-auto hidden md:block" />
                            </div>
                            <div className="flex justify-end md:flex-1">
                                <div className="pointer-events-auto">
                                    <ThemeToggle />
                                </div>
                            </div>
                        </div>
                    </Container>
                </div>
            </header>
            {isHomePage && (
                <div
                    className="hidden flex-none md:block"
                    style={{ height: 'var(--content-offset)' }}
                />
            )}
        </>
    )
}
