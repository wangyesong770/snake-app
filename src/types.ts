/**
 * Shared domain types for the Snake game.
 * Reused across GameEngine / Renderer / InputController / UIShell.
 */

/** Cardinal direction the snake can travel. */
export type Direction = 'up' | 'down' | 'left' | 'right'

/** A cell coordinate on the game grid. */
export interface Point {
  x: number
  y: number
}

/** High-level lifecycle phase of a game session. */
export type GamePhase = 'idle' | 'running' | 'paused' | 'over'

/** Full snapshot of the game world for a single tick. */
export interface GameState {
  snake: Point[]
  food: Point
  dir: Direction
  score: number
  phase: GamePhase
}
