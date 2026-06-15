import type { ExcalidrawElementSkeleton } from '@excalidraw/excalidraw/data/transform'

function stage(
    text: string,
    backgroundColor: string,
    x: number,
    y: number,
    type: 'rectangle' | 'ellipse' = 'rectangle',
): ExcalidrawElementSkeleton {
    return {
        type,
        x,
        y,
        width: 160,
        height: type === 'ellipse' ? 56 : 40,
        strokeColor: '#1e1e2e',
        backgroundColor,
        fillStyle: 'solid',
        label: { text, fontSize: 17 },
    }
}

// Excalidraw substitutes its default arrow length for a width of zero.
function arrow(x: number, y: number, width = 1): ExcalidrawElementSkeleton {
    return { type: 'arrow', x, y, width, height: 22, roughness: 0 }
}

export const pipeline = [
    { type: 'text', text: 'Review pipeline', x: 94, y: 0, fontSize: 21 },
    stage('PR history', '#cba6f7', 0, 40, 'ellipse'),
    stage('Diff hunks', '#f5e0dc', 188, 40, 'ellipse'),
    arrow(88, 99, 44),
    arrow(260, 99, -44),
    stage('Extraction', '#fab387', 94, 125),
    arrow(174, 169),
    stage('Weighting', '#f9e2af', 94, 195),
    arrow(174, 239),
    stage('Synthesis', '#a6e3a1', 94, 265),
    arrow(174, 309),
    stage('Merging', '#89b4fa', 94, 335),
    arrow(132, 379, -44),
    arrow(216, 379, 44),
    stage('Standards', '#f38ba8', 0, 405),
    stage('.cursorrules', '#f5c2e7', 188, 405),
] satisfies ExcalidrawElementSkeleton[]
