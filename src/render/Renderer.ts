import type { GameState } from '@/types'

/**
 * Renderer — draws the game world onto an HTML5 Canvas.
 *
 * Responsibilities (to be implemented in the Renderer task):
 *  - draw snake, food, grid and score overlay
 *  - render per-frame from a GameState, keeping a clean, minimal style
 *
 * Depends on: GameEngine (consumes its GameState)
 */
export class Renderer {
  constructor(private readonly ctx: CanvasRenderingContext2D) {}

  /** Render a single frame for the given state. */
  render(_state: GameState): void {
    // TODO(Renderer task): draw grid, snake, food and score overlay.
    void this.ctx
  }
}
