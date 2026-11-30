const MS_PER_SECOND = 1000;

export const easeOut3 = (progress: number) => 1 - Math.pow(1 - progress, 3);
export const easeIn3 = (progress: number) => progress * progress * progress;
export const easeInOut3 = (progress: number) =>
  progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
export const linear = (progress: number) => progress;

// decaying oscillation, 0 at both ends
export const damped = (progress: number, cycles: number, decay: number) =>
  Math.exp(-decay * progress) *
  Math.sin(2 * Math.PI * cycles * progress) *
  (1 - progress);

export function tween(
  from: number,
  end: number,
  duration: number,
  ease: (progress: number) => number,
  onUpdate: (value: number) => void
): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now();
    const tick = () => {
      // duration in seconds, perf.now in ms
      const progress =
        duration > 0
          ? Math.min(
              (performance.now() - start) / (duration * MS_PER_SECOND),
              1
            )
          : 1;
      onUpdate(from + (end - from) * ease(progress));
      if (progress < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
}

export const wait = (seconds: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, seconds * MS_PER_SECOND));
