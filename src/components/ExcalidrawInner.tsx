'use client'

import { useMemo, useRef } from 'react'
import { Excalidraw, convertToExcalidrawElements } from '@excalidraw/excalidraw'
import type { ExcalidrawElementSkeleton } from '@excalidraw/excalidraw/data/transform'
import type {
    ExcalidrawImperativeAPI,
    ExcalidrawProps,
} from '@excalidraw/excalidraw/types'
import { useTheme } from 'next-themes'

import '@excalidraw/excalidraw/index.css'

export default function ExcalidrawInner({
    height = '500px',
    theme,
    elements,
    'aria-label': label = 'Interactive diagram',
    ...props
}: ExcalidrawProps & {
    height?: string
    elements?: ExcalidrawElementSkeleton[]
    'aria-label'?: string
}) {
    const { resolvedTheme } = useTheme()
    const initialData = useMemo(
        () => elements && { elements: convertToExcalidrawElements(elements) },
        [elements],
    )
    const api = useRef<ExcalidrawImperativeAPI | null>(null)
    const fittedWidth = useRef(0)

    return (
        <div
            style={{ height }}
            className="excalidraw-container not-prose my-8"
            role="region"
            aria-label={label}
        >
            <Excalidraw
                viewModeEnabled
                initialData={initialData ?? null}
                theme={theme ?? (resolvedTheme === 'dark' ? 'dark' : 'light')}
                excalidrawAPI={(instance) => {
                    api.current = instance
                }}
                onChange={(elements, { width }) => {
                    // Fit after loading or resizing, without undoing manual zoom.
                    if (
                        elements.length &&
                        api.current &&
                        width !== fittedWidth.current
                    ) {
                        fittedWidth.current = width
                        api.current.scrollToContent(elements, {
                            fitToViewport: true,
                            viewportZoomFactor: 0.93,
                            canvasOffsets: {
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 56,
                            },
                        })
                    }
                }}
                {...props}
            />
        </div>
    )
}
