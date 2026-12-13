import { withSentryConfig } from '@sentry/nextjs/config'
import nextMDX from '@next/mdx'
import { type Options } from 'rehype-pretty-code'
import { type NextConfig } from 'next'

const nextConfig: NextConfig = {
    typedRoutes: true,
    images: {
        formats: ['image/avif', 'image/webp'],
        imageSizes: [32, 48, 64, 96, 128, 160, 256, 288, 320, 384, 512],
    },
    pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
}

const prettyCodeOptions: Options = {
    theme: {
        dark: 'catppuccin-mocha',
        light: 'catppuccin-latte',
    },
    defaultLang: 'plaintext',
}

const withMDX = nextMDX({
    extension: /\.mdx?$/,
    options: {
        remarkPlugins: ['remark-gfm'],
        rehypePlugins: [['rehype-pretty-code', prettyCodeOptions]],
    },
})

const sentryOrg = process.env['SENTRY_ORG']
const sentryProject = process.env['SENTRY_PROJECT']

export default withSentryConfig(withMDX(nextConfig), {
    ...(sentryOrg ? { org: sentryOrg } : {}),
    ...(sentryProject ? { project: sentryProject } : {}),
    silent: !process.env['CI'],
    telemetry: false,
    widenClientFileUpload: true,
    tunnelRoute: '/monitoring',
    webpack: {
        automaticVercelMonitors: true,
        treeshake: { removeDebugLogging: true },
    },
})
