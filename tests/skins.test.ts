import { describe, expect, it } from 'vitest';

import { pixelArtScale } from '@/skins';

// upscales a grid of grey levels by `factor`
const upscaled = (grid: number[][], factor: number) => {
  const height = grid.length * factor;
  const width = grid[0].length * factor;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const value = grid[Math.floor(row / factor)][Math.floor(col / factor)];
      data.set([value, value, value, 255], (row * width + col) * 4);
    }
  }
  return { data, width, height };
};

describe('pixelArtScale', () => {
  it('recovers the upscale factor of nearest-neighbour pixel art', () => {
    const { data, width, height } = upscaled(
      [
        [0, 50, 0],
        [50, 0, 50],
      ],
      10
    );
    expect(pixelArtScale(data, width, height)).toBe(10);
  });

  it('returns 1 when neighbouring pixels differ (photo / native art)', () => {
    const { data, width, height } = upscaled(
      [
        [0, 50],
        [50, 0],
      ],
      1
    );
    expect(pixelArtScale(data, width, height)).toBe(1);
  });
});
