import * as THREE from 'three';

/**
 * See https://threejsfundamentals.org/threejs/lessons/threejs-billboards.html
 * Basically a 3D sprite
 */
export function makeLabelCanvasTexture(baseWidth, size, name) {
  const borderSize = 6;
  const ctx = document.createElement('canvas').getContext('2d');
  const font = `${size}px Tahoma, sans-serif`;
  ctx.font = font;
  // measure how long the name will be
  const textWidth = ctx.measureText(name).width;

  const doubleBorderSize = borderSize * 2;
  const width = Math.max(baseWidth, Math.ceil(textWidth)) + doubleBorderSize;
  const height = size + doubleBorderSize;
  ctx.canvas.width = width;
  ctx.canvas.height = height;

  // need to set font again after resizing canvas
  ctx.font = font;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';

  ctx.fillStyle = '#EEE';
  ctx.fillRect(0, 0, width, height);

  // scale to fit only if text exceeds available width
  const scaleFactor = Math.min(1, (width - doubleBorderSize) / Math.max(1, textWidth));
  ctx.translate(width / 2, height / 2);
  ctx.scale(scaleFactor, 1);
  ctx.fillStyle = 'black';
  ctx.fillText(name, 0, 0);

  // return ctx.canvas;

  // create texture
  const texture = new THREE.CanvasTexture(ctx.canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;

  return texture;
}
