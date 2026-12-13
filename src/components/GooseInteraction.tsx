'use client'

import { useState } from 'react'

export function GooseInteraction() {
    const [isHonking, setIsHonking] = useState(false)

    const honk = () => {
        if (isHonking) return
        setIsHonking(true)
        setTimeout(() => setIsHonking(false), 1500)
    }

    return (
        <div className="relative flex items-center justify-center">
            <div
                role="status"
                className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2"
            >
                {isHonking && (
                    <div className="goose-honk bg-ctp-surface0 text-ctp-text border-ctp-surface1 rounded-lg border px-2 py-1 text-xs font-bold whitespace-nowrap shadow-sm">
                        HONK!
                        <div className="bg-ctp-surface0 border-ctp-surface1 absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b" />
                    </div>
                )}
            </div>
            <button
                type="button"
                onClick={honk}
                className="goose cursor-pointer text-2xl opacity-40 grayscale transition-opacity select-none hover:opacity-100 hover:grayscale-0"
                aria-label="Developerfy goose. Click for a honk."
                title="Developerfy Goose"
            >
                <span aria-hidden="true">🪿</span>
            </button>
        </div>
    )
}
