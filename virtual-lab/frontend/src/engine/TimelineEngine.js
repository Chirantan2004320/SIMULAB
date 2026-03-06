class TimelineEngine {
  constructor() {
    this.isPlaying = false;
    this.executor = null;
    this.speed = 800;
  }

  /* ================= EXECUTOR ================= */

  setExecutor(executor) {
    this.executor = executor;
  }

  /* ================= PLAY ================= */

  play(speed = 800) {
    if (!this.executor || this.isPlaying) return;

    this.speed = speed;
    this.isPlaying = true;

    const loop = async () => {
      if (!this.isPlaying) return;

      const finished = await this.executor();

      // stop automatically when algo ends
      if (finished === true) {
        this.isPlaying = false;
        return;
      }

      setTimeout(loop, this.speed);
    };

    loop();
  }

  /* ================= STEP ================= */

  async next() {
    if (!this.executor) return;
    await this.executor();
  }

  /* ================= PAUSE ================= */

  pause() {
    this.isPlaying = false;
  }

  /* ================= RESET ================= */

  reset() {
    this.pause();
  }

  /* ⭐ COMPATIBILITY FIX (prevents crashes) */
  clear() {
    this.reset();
  }
}

export const timeline = new TimelineEngine();