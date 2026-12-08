const ease = value => value * value * (3 - 2 * value);

// Seconds in each part of the automatic breathing loop.
export const DURATIONS = Object.freeze({ opening: 3.6, holding: 4, closing: 3.2, resting: 1.2 });

export class BloomCycle {
  constructor({ reducedMotion = false } = {}) {
    this.mode = reducedMotion ? 'manual' : 'auto';
    this.progress = reducedMotion ? 1 : 0;
    this.phase = reducedMotion ? 'open' : 'opening';
    this.elapsed = 0;
    this.from = this.progress;
    this.target = 1;
  }

  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    this.elapsed = 0;
    if (mode === 'auto') {
      if (this.progress === 1) this.phase = 'holding';
      else this.transition(1);
    } else {
      this.phase = this.progress === 0 ? 'resting' : this.progress === 1 ? 'open' : 'paused';
    }
  }

  transition(target, immediate = false) {
    this.from = this.progress;
    this.target = target;
    this.elapsed = 0;
    if (immediate || this.progress === target) {
      this.progress = target;
      this.phase = target ? (this.mode === 'auto' ? 'holding' : 'open') : 'resting';
    } else {
      this.phase = target ? 'opening' : 'closing';
    }
  }

  advance(seconds, reducedMotion = false) {
    let remaining = Math.max(0, seconds);
    while (remaining > 0) {
      const moving = this.phase === 'opening' || this.phase === 'closing';
      if (!moving && this.mode === 'manual') break;
      const duration = moving
        ? (reducedMotion ? 0 : DURATIONS[this.phase] * Math.abs(this.target - this.from))
        : DURATIONS[this.phase];
      const step = Math.min(remaining, Math.max(0, duration - this.elapsed));
      this.elapsed += step;
      remaining -= step;
      if (moving) {
        const fraction = duration ? Math.min(1, this.elapsed / duration) : 1;
        this.progress = this.from + (this.target - this.from) * ease(fraction);
      }
      if (this.elapsed < duration) break;
      this.elapsed = 0;
      if (moving) {
        this.progress = this.target;
        this.phase = this.target ? (this.mode === 'auto' ? 'holding' : 'open') : 'resting';
      } else if (this.phase === 'holding') this.transition(0);
      else if (this.phase === 'resting') this.transition(1);
    }
    return this.progress;
  }
}
