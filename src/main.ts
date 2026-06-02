import './style.css'

/**
 * Entry point. For this scaffold task we only verify the render pipeline is
 * wired up: grab the canvas 2D context and draw a placeholder board (border +
 * background). Real gameplay is composed via UIShell in later tasks.
 */
const CANVAS_SIZE = 480

const canvas = document.querySelector<HTMLCanvasElement>('#game')
if (!canvas) {
  throw new Error('Canvas element #game not found')
}

const ctx = canvas.getContext('2d')
if (!ctx) {
  throw new Error('Failed to acquire 2D rendering context')
}

// Placeholder board: subtle background fill + border so the empty canvas is
// visible when running `npm run dev`.
ctx.fillStyle = '#fafafa'
ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

ctx.strokeStyle = '#d0d0d0'
ctx.lineWidth = 2
ctx.strokeRect(1, 1, CANVAS_SIZE - 2, CANVAS_SIZE - 2)
