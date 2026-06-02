import type { Direction, GameState } from '@/types'

/**
 * GameEngine — core game loop and state machine.
 *
 * Responsibilities (to be implemented in the GameEngine task):
 *  - grid logic, snake movement, food spawning
 *  - collision detection (self / wall) and scoring
 *  - start / pause / restart state management
 *  - the "no direct reversal" rule
 *
 * Depends on: (none)
 */
export class GameEngine {
  // TODO(GameEngine task): hold and advance GameState.

  /** Advance the simulation by one tick. */
  tick(): void {
    // TODO: implement game loop step.
  }

  /** Queue a direction change, honouring the no-reversal rule. */
  setDirection(_dir: Direction): void {
    // TODO: implement direction handling.
  }

  /** Return the current immutable game state. */
  getState(): GameState {
    // TODO: return the live state once the engine is implemented.
    throw new Error('GameEngine.getState not implemented')
  }
}
