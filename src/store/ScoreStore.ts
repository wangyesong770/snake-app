/**
 * ScoreStore — persistence boundary for the high score.
 *
 * Defined as an interface + adapter so the local implementation can later be
 * swapped for a remote/cloud-sync implementation without touching the engine
 * (reserved for a future mobile / cloud-sync task).
 */
export interface ScoreStore {
  /** Return the persisted historical high score. */
  getHighScore(): number
  /** Persist a new high score. */
  setHighScore(score: number): void
}

/**
 * LocalScoreStore — localStorage-backed ScoreStore (placeholder).
 *
 * Real implementation lands in the ScoreStore task.
 */
export class LocalScoreStore implements ScoreStore {
  getHighScore(): number {
    // TODO(ScoreStore task): read from localStorage.
    throw new Error('LocalScoreStore.getHighScore not implemented')
  }

  setHighScore(_score: number): void {
    // TODO(ScoreStore task): write to localStorage.
    throw new Error('LocalScoreStore.setHighScore not implemented')
  }
}
