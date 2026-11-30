import pickaxeMinecraftUrl from '@assets/textures/minecraft_pickaxe.png?inline';
import stickMinecraftUrl from '@assets/textures/minecraft_stick.png?inline';
import * as THREE from 'three';

import type { Skin } from '@/types';

const DEPTH_TILT = 0.42; // ~24 degrees
const SPRITE_MAX_RES = 16; // non pixel art is scaled down to this
const PIXEL_ART_MAX_RES = 64; // pixel art up to this size keeps native res
// per-face shade, order: +x -x +y -y +z -z
const FACE_SHADE = [0.6, 0.6, 0.8, 0.5, 1, 0.6];
const MIN_ALPHA = 10; // skip near-transparent pixels

type SkinResult = {
  objects: THREE.Object3D[];
  depthTilt: number;
};

export function disposeSkinObjects(objects: THREE.Object3D[]): void {
  for (const object of objects) {
    if (object instanceof THREE.Group) {
      disposeSkinObjects([...object.children]);
    } else {
      const mesh = object as THREE.Mesh;
      mesh.geometry.dispose();
      if (Array.isArray(mesh.material)) {
        for (const mat of mesh.material) {
          (mat as THREE.MeshStandardMaterial).map?.dispose();
          mat.dispose();
        }
      } else {
        (mesh.material as THREE.MeshStandardMaterial).map?.dispose();
        mesh.material.dispose();
      }
    }
  }
}

const gcd = (left: number, right: number): number =>
  right === 0 ? left : gcd(right, left % right);

// art pixel size in source pixels, gcd of same-colour runs
export function pixelArtScale(
  data: Uint8ClampedArray,
  width: number,
  height: number
): number {
  const isSame = (first: number, second: number) =>
    data[first] === data[second] &&
    data[first + 1] === data[second + 1] &&
    data[first + 2] === data[second + 2] &&
    data[first + 3] === data[second + 3];
  const lineScale = (
    start: number,
    stride: number,
    count: number,
    scale: number
  ) => {
    let result = scale;
    let run = 1;
    for (let step = 1; step <= count; step++) {
      const index = start + step * stride;
      if (step < count && isSame(index, index - stride)) run++;
      else {
        result = gcd(result, run);
        run = 1;
      }
    }
    return result;
  };
  let scale = gcd(width, height);
  for (let row = 0; row < height && scale > 1; row++) {
    scale = lineScale(row * width * 4, 4, width, scale);
  }
  for (let col = 0; col < width && scale > 1; col++) {
    scale = lineScale(col * 4, width * 4, height, scale);
  }
  return scale;
}

function spriteGrid(img: HTMLImageElement): {
  width: number;
  height: number;
  pixelArt: boolean;
} {
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const context = canvas.getContext('2d');
  if (context) {
    context.drawImage(img, 0, 0);
    const { data } = context.getImageData(0, 0, img.width, img.height);
    const scale = pixelArtScale(data, img.width, img.height);
    const width = img.width / scale;
    const height = img.height / scale;
    if (Math.max(width, height) <= PIXEL_ART_MAX_RES) {
      return { width, height, pixelArt: true };
    }
  }
  const scale = Math.min(1, SPRITE_MAX_RES / Math.max(img.width, img.height));
  return {
    width: Math.round(img.width * scale),
    height: Math.round(img.height * scale),
    pixelArt: false,
  };
}

function shadedBox(size: number): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(size, size, size * 0.5);
  const shades = FACE_SHADE.flatMap((shade) =>
    Array.from({ length: 4 }, () => [shade, shade, shade]).flat()
  );
  geo.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  return geo;
}

export function buildVoxelSprite(
  url: string,
  stickLength: number,
  onLoaded: (contentHeight: number, angle: number) => void
): THREE.Group {
  const group = new THREE.Group();
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.addEventListener('load', () => {
    try {
      const { width, height, pixelArt } = spriteGrid(img);
      const pixelSize = stickLength / Math.max(width, height);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) return;
      // nearest keeps pixel art exact
      context.imageSmoothingEnabled = !pixelArt;
      context.drawImage(img, 0, 0, width, height);
      const { data } = context.getImageData(0, 0, width, height);

      type Pixel = {
        pixelX: number;
        pixelY: number;
        red: number;
        green: number;
        blue: number;
      };
      const pixels: Pixel[] = [];
      for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
          const index = (row * width + col) * 4;
          if (data[index + 3] > MIN_ALPHA) {
            pixels.push({
              pixelX: col,
              pixelY: row,
              red: data[index] / 255,
              green: data[index + 1] / 255,
              blue: data[index + 2] / 255,
            });
          }
        }
      }
      if (pixels.length === 0) return;

      // exact size, bigger boxes overlap into a zigzag
      const geo = shadedBox(pixelSize);
      // unlit so the front face matches the PNG
      const mat = new THREE.MeshBasicMaterial({ vertexColors: true });
      const mesh = new THREE.InstancedMesh(geo, mat, pixels.length);

      // lean from the principal axis of all pixels, first vs last row was a few degrees off
      const count = pixels.length;
      const meanX = pixels.reduce((sum, pix) => sum + pix.pixelX, 0) / count;
      const meanY = pixels.reduce((sum, pix) => sum - pix.pixelY, 0) / count;
      let sxx = 0;
      let syy = 0;
      let sxy = 0;
      for (const { pixelX, pixelY } of pixels) {
        const offX = pixelX - meanX;
        const offY = -pixelY - meanY;
        sxx += offX * offX;
        syy += offY * offY;
        sxy += offX * offY;
      }
      const theta = 0.5 * Math.atan2(2 * sxy, sxx - syy);
      const axisX = Math.sin(theta) < 0 ? -Math.cos(theta) : Math.cos(theta);
      const axisY = Math.abs(Math.sin(theta));
      // args swapped from Y axis since sticks point up, not right
      const detectedAngle = Math.atan2(axisX, axisY);

      // base sits on the axis so the stick stays centred
      const along = pixels.map(
        (pix) => pix.pixelX * axisX - pix.pixelY * axisY
      );
      const minAlong = Math.min(...along);
      const meanAlong = meanX * axisX + meanY * axisY;
      const baseX = meanX + axisX * (minAlong - 0.5 - meanAlong);
      const baseY = meanY + axisY * (minAlong - 0.5 - meanAlong);
      const contentHeight = (Math.max(...along) - minAlong + 1) * pixelSize;

      const matrix = new THREE.Matrix4();
      const color = new THREE.Color();
      for (const [
        pixIndex,
        { pixelX, pixelY, red, green, blue },
      ] of pixels.entries()) {
        const localX = (pixelX - baseX) * pixelSize;
        const localY = (-pixelY - baseY) * pixelSize;
        matrix.setPosition(localX, localY, 0);
        mesh.setMatrixAt(pixIndex, matrix);
        color.setRGB(red, green, blue, THREE.SRGBColorSpace);
        mesh.setColorAt(pixIndex, color);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

      group.add(mesh);
      onLoaded(contentHeight, detectedAngle);
    } catch {
      // CORS or decode failure
    }
  });
  img.src = url;
  return group;
}

export function buildSkin(
  skin: Skin,
  stickLength: number,
  stickColor: string,
  customSkinUrl: string,
  onLoaded: (contentHeight: number, angle?: number) => void
): SkinResult {
  const spriteUrls: Record<string, string | undefined> = {
    minecraft: stickMinecraftUrl,
    minecraft_pickaxe: pickaxeMinecraftUrl,
    custom: customSkinUrl || undefined,
  };
  const spriteUrl = spriteUrls[skin];

  if (spriteUrl !== undefined) {
    const group = buildVoxelSprite(
      spriteUrl,
      stickLength,
      (skinHeight: number, angle: number) => onLoaded(skinHeight, angle)
    );
    return { objects: [group], depthTilt: DEPTH_TILT };
  }

  // wood (default)
  const bodyGeo = new THREE.CylinderGeometry(9, 13, stickLength, 28, 1);
  bodyGeo.translate(0, stickLength / 2, 0);

  const capGeo = new THREE.SphereGeometry(
    9,
    20,
    14,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2
  );
  capGeo.translate(0, stickLength, 0);

  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(stickColor),
    roughness: 0.82,
    metalness: 0.04,
  });
  return {
    objects: [new THREE.Mesh(bodyGeo, mat), new THREE.Mesh(capGeo, mat)],
    depthTilt: DEPTH_TILT,
  };
}
