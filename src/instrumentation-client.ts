const dsn = process.env['NEXT_PUBLIC_SENTRY_DSN']

let captureRouterTransitionStart:
    typeof import('@sentry/nextjs').captureRouterTransitionStart | undefined

if (dsn) {
    void import('@sentry/nextjs').then((Sentry) => {
        Sentry.init({
            dsn,
            integrations: [Sentry.replayIntegration()],
            tracesSampleRate: 1,
            enableLogs: true,
            replaysSessionSampleRate: 0.1,
            replaysOnErrorSampleRate: 1,
            sendDefaultPii: true,
        })
        captureRouterTransitionStart = Sentry.captureRouterTransitionStart
    })
}

export function onRouterTransitionStart(
    url: string,
    type: 'push' | 'replace' | 'traverse',
) {
    captureRouterTransitionStart?.(url, type)
}
