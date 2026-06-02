/**
 * AudioManager — background music playback and mute toggle.
 *
 * Responsibilities (to be implemented in the AudioManager task):
 *  - play relaxed background music, respecting the browser's
 *    "play only after first user interaction" autoplay policy
 *  - expose a mute / unmute toggle
 *  - reserved hook for one-shot sound effects (eat / game-over)
 *
 * Depends on: (none)
 */
export class AudioManager {
  private muted = false

  /** Start (or resume) background music after a user gesture. */
  play(): void {
    // TODO(AudioManager task): start background music.
  }

  /** Pause background music. */
  pause(): void {
    // TODO(AudioManager task): pause background music.
  }

  /** Toggle mute state; returns the new muted value. */
  toggleMute(): boolean {
    this.muted = !this.muted
    // TODO(AudioManager task): apply mute state to the audio element.
    return this.muted
  }
}
