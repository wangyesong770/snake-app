import { GameEngine } from '@/engine/GameEngine'
import { Renderer } from '@/render/Renderer'
import { InputController } from '@/input/InputController'
import { LocalScoreStore, type ScoreStore } from '@/store/ScoreStore'
import { AudioManager } from '@/audio/AudioManager'

/**
 * UIShell — page skeleton and controls.
 *
 * Responsibilities (to be implemented in the UIShell task):
 *  - start / pause / restart buttons, music toggle
 *  - current-score and high-score display
 *  - compose the engine, renderer, input, store and audio into a
 *    playable page
 *
 * Depends on: GameEngine, Renderer, InputController, ScoreStore, AudioManager
 */
export class UIShell {
  private readonly engine = new GameEngine()
  private readonly input = new InputController()
  private readonly audio = new AudioManager()
  private readonly scoreStore: ScoreStore = new LocalScoreStore()
  private readonly renderer: Renderer

  constructor(ctx: CanvasRenderingContext2D) {
    this.renderer = new Renderer(ctx)
  }

  /** Wire up controls and start the page (placeholder). */
  mount(): void {
    // TODO(UIShell task): bind controls and drive the engine/renderer loop.
    void this.engine
    void this.input
    void this.audio
    void this.scoreStore
    void this.renderer
  }
}
