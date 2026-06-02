import type { Direction } from '@/types'

/** Callback invoked when an input source resolves a direction command. */
export type DirectionHandler = (dir: Direction) => void

/**
 * InputAdapter — pluggable input source.
 *
 * Each concrete adapter (keyboard, mouse, and a reserved touch/gesture
 * adapter for mobile) normalises raw events into Direction commands and
 * forwards them through the supplied handler.
 */
export interface InputAdapter {
  /** Begin listening; emit Direction commands via `onDirection`. */
  attach(onDirection: DirectionHandler): void
  /** Stop listening and release any event handlers. */
  detach(): void
}

/**
 * InputController — unified direction-input abstraction layer.
 *
 * Aggregates keyboard (arrows / WASD) and mouse-click adapters, normalising
 * them into direction commands for the engine. The InputAdapter interface
 * keeps touch/gesture support reserved for a future mobile task.
 *
 * Depends on: GameEngine (forwards normalised direction commands)
 */
export class InputController {
  private readonly adapters: InputAdapter[] = []

  /** Register an input adapter (keyboard, mouse, future touch, …). */
  register(adapter: InputAdapter): void {
    this.adapters.push(adapter)
  }

  /** Attach all adapters, routing their commands through `onDirection`. */
  start(onDirection: DirectionHandler): void {
    // TODO(InputController task): wire concrete adapters.
    for (const adapter of this.adapters) {
      adapter.attach(onDirection)
    }
  }

  /** Detach all adapters. */
  stop(): void {
    for (const adapter of this.adapters) {
      adapter.detach()
    }
  }
}
