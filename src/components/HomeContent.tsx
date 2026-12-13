import Image, { type ImageProps } from 'next/image'
import clsx from 'clsx'
import { Container } from '@/components/Container'
import {
    GitHubIcon,
    MastodonIcon,
    LinkedInIcon,
} from '@/components/SocialIcons'
import { BriefcaseIcon, MailIcon } from '@/components/GeneralIcons'
import { SurfaceCard } from '@/components/PagePrimitives'
import { SocialLink } from '@/components/SocialLink'
import { InternalExternalLink } from '@/components/InternalExternalLink'

import image1 from '@/static/imgs/photos/paint-night.jpg'
import image2 from '@/static/imgs/photos/porto.jpg'
import image3 from '@/static/imgs/photos/sam-wedding.jpg'
import image4 from '@/static/imgs/photos/mabyduck.jpeg'
import image5 from '@/static/imgs/photos/djangocon-eu-2026.jpg'

import logoDeveloperfy from '@/static/imgs/logos/developerfy.svg'
import logoGoogle from '@/static/imgs/logos/google.svg'
import logoTorchbox from '@/static/imgs/logos/tbx.svg'
import logoMabyDuck from '@/static/imgs/logos/mabyduck.png'

import { workExperience, type ExperienceItem } from '@/lib/profile-content'

const logos: Record<string, ImageProps['src']> = {
    mabyduck: logoMabyDuck,
    developerfy: logoDeveloperfy,
    google: logoGoogle,
    torchbox: logoTorchbox,
}

function Role({ role }: { role: ExperienceItem }): React.ReactElement {
    const logo = logos[role.key]
    if (!logo) throw new Error(`Missing logo for ${role.company}`)

    return (
        <li className="-mx-3 flex flex-col gap-3 rounded-xl p-3">
            <div className="flex items-start gap-4">
                <div className="bg-ctp-mantle shadow-ctp-crust/10 ring-ctp-surface0/80 relative flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full p-1.5 dark:bg-ctp-text/90 dark:ring-ctp-text/15 dark:ring-1">
                        <Image
                            src={logo}
                            alt=""
                            sizes="2.5rem"
                            className="h-full w-full object-contain"
                        />
                    </div>
                </div>
                <dl className="flex flex-auto flex-wrap gap-x-3 sm:flex">
                    <dt className="sr-only">Company</dt>
                    <dd className="text-ctp-text w-full flex-none text-sm font-medium">
                        {role.company}
                    </dd>
                    <dt className="sr-only">Role</dt>
                    <dd className="text-ctp-subtext1 text-xs">{role.title}</dd>
                    <dt className="sr-only">Date</dt>
                    <dd
                        className="text-ctp-subtext1 ml-auto whitespace-nowrap text-xs"
                        aria-label={`${role.startLabel} until ${role.endLabel}`}
                    >
                        <time dateTime={role.startDateTime}>
                            {role.startLabel}
                        </time>{' '}
                        <span aria-hidden="true">—</span>{' '}
                        <time dateTime={role.endDateTime}>{role.endLabel}</time>
                    </dd>
                </dl>
            </div>
            {role.bullets?.length ?
                <ul className="text-ctp-subtext1 ml-14 list-disc space-y-1.5 pl-4 text-sm">
                    {role.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                    ))}
                </ul>
            :   null}
        </li>
    )
}

function Resume(): React.ReactElement {
    return (
        <SurfaceCard className="relative mx-auto max-w-2xl overflow-hidden p-6 sm:p-8">
            <h2 className="text-ctp-text mb-6 flex items-center text-sm font-semibold">
                <BriefcaseIcon className="h-5 w-5 flex-none" />
                <span className="ml-3">Work experience</span>
            </h2>
            <ol className="space-y-3">
                {workExperience.map((role) => (
                    <Role key={role.key} role={role} />
                ))}
            </ol>
        </SurfaceCard>
    )
}

function Photos(): React.ReactElement {
    const rotations = [
        'rotate-2',
        '-rotate-2',
        'rotate-2',
        'rotate-2',
        '-rotate-2',
    ]

    const photoData = [
        {
            image: image2,
            caption: 'Porto',
            details:
                'Probably one of my favourite cities, green wine and sunsets.',
            date: 'March 2023',
        },
        {
            image: image1,
            caption: 'Paint-night',
            details: 'An evening of badly painting a raccoon, with wine.',
            date: 'November 2024',
        },
        {
            image: image3,
            preload: true,
            caption: 'A good friend’s wedding',
            details:
                'Best man for a good friend, which meant dressing up for once.',
            date: 'Summer 2025',
        },
        {
            image: image4,
            caption: 'Mabyduck',
            details: 'New team photos. The duck outfit was not optional.',
            date: 'Feb 2026',
        },
        {
            image: image5,
            // The wide photo is cropped to fill a portrait frame.
            sizes: '(min-width: 640px) 38rem, 10rem',
            caption: 'Djangocon Athens',
            details: 'Great talks, and I got to meet old friends.',
            date: '2026',
        },
    ]

    return (
        <div className="mt-12 sm:mt-16">
            <div className="-my-4 flex justify-center gap-4 overflow-hidden py-4 sm:gap-6">
                {photoData.map((data, index) => (
                    <div
                        key={data.image.src}
                        className={clsx(
                            'photo-card relative aspect-[3/4] w-[clamp(8rem,36vw,10rem)] flex-none sm:w-64',
                            rotations[index % rotations.length],
                        )}
                    >
                        <figure className="photo-card-frame">
                            <Image
                                src={data.image}
                                alt=""
                                preload={data.preload ?? false}
                                fetchPriority={data.preload ? 'high' : 'low'}
                                sizes={
                                    data.sizes ??
                                    '(min-width: 640px) 16rem, clamp(8rem, 36vw, 10rem)'
                                }
                                className="photo-card-image"
                            />
                            <div className="photo-card-scrim" />
                            <div className="photo-card-sheen" />
                            <figcaption className="photo-card-caption">
                                <span className="text-[10px] font-bold tracking-widest text-ctp-blue uppercase dark:text-ctp-pink">
                                    {data.date}
                                </span>
                                <span className="mt-1 text-sm font-semibold text-white sm:text-base">
                                    {data.caption}
                                </span>
                                <p className="mt-1 line-clamp-2 text-xs text-white/80 sm:line-clamp-none">
                                    {data.details}
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                ))}
            </div>
        </div>
    )
}

export function HomeContent(): React.ReactElement {
    return (
        <>
            <Container className="mt-12 sm:mt-20">
                <div className="max-w-2xl">
                    <h1 className="text-ctp-text text-4xl font-bold tracking-tight sm:text-5xl">
                        William Blackie
                    </h1>
                    <p className="text-ctp-text mt-6 text-lg leading-relaxed">
                        I&apos;m a full-stack engineer based in Bristol and
                        London. I build product and platform software with
                        Python (Django, Wagtail) and TypeScript (React,
                        Next.js).
                    </p>
                    <p className="text-ctp-subtext1 mt-6 text-base">
                        I currently work as Staff Engineer at{' '}
                        <InternalExternalLink
                            href="https://mabyduck.com"
                            rel="noopener noreferrer"
                            target="_blank"
                            text="Mabyduck"
                        />
                        , after four years at{' '}
                        <InternalExternalLink
                            href="https://www.torchbox.com"
                            rel="noopener noreferrer"
                            target="_blank"
                            text="Torchbox"
                        />
                        , a contract with Google DeepMind, and freelance work
                        through Developerfy.
                    </p>
                    <p className="text-ctp-subtext1 mt-6 text-base">
                        I write about delivery, tooling, and lessons from real
                        projects on the{' '}
                        <InternalExternalLink href="/articles" prefetch={false}>
                            blog
                        </InternalExternalLink>
                        .
                    </p>

                    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                        <SocialLink
                            href="mailto:will@developerfy.com"
                            srLabel="Send me an email"
                            icon={MailIcon}
                        />
                        <SocialLink
                            href="https://github.com/William-Blackie"
                            srLabel="Follow on GitHub"
                            icon={GitHubIcon}
                        />
                        <SocialLink
                            href="https://www.linkedin.com/in/william-blackie/"
                            srLabel="Follow on LinkedIn"
                            icon={LinkedInIcon}
                        />
                        <SocialLink
                            href="https://mastodon.social/@williamblackie"
                            srLabel="Follow on Mastodon"
                            icon={MastodonIcon}
                        />
                    </ul>
                </div>
            </Container>
            <Photos />
            <Container className="mt-16 sm:mt-24">
                <Resume />
            </Container>
        </>
    )
}
