import { CanvasTexture, SRGBColorSpace } from 'three';
import snippet from './code-snippet.json';

/** Real files of this project, shown in the editor's explorer. */
const TREE: [depth: number, name: string, active?: boolean][] = [
  [0, 'the-digital-edition'],
  [1, 'src'],
  [2, 'magazine'],
  [3, 'curl'],
  [4, 'geometry.ts', true],
  [4, 'shaders.ts'],
  [4, 'CurlRenderer.ts'],
  [3, 'snapshot'],
  [3, 'FlipController.ts'],
  [3, 'book.ts'],
  [2, 'editorial'],
  [2, 'content'],
  [2, 'i18n'],
  [1, 'public'],
  [1, 'package.json'],
];

const W = 1600;
const H = 1000;

/**
 * A code editor painted on a canvas, used as the laptop screen texture.
 * The code is a real excerpt of this portfolio (generated at build time with Shiki).
 */
export function createCodeScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-jetbrains').trim() || 'monospace';
  const lineHeight = 30;
  const codeTop = 118;
  const codeLeft = 360;

  function draw(time: number) {
    ctx.fillStyle = '#0b0b0c';
    ctx.fillRect(0, 0, W, H);

    // title bar
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, W, 48);
    ['#3a3a3d', '#3a3a3d', '#3a3a3d'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(28 + i * 26, 24, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#8a8a8a';
    ctx.font = `20px ${mono}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${snippet.file} — the-digital-edition`, W / 2, 31);
    ctx.textAlign = 'left';

    // explorer
    ctx.fillStyle = '#101012';
    ctx.fillRect(0, 48, 320, H - 48);
    ctx.fillStyle = '#6b6b70';
    ctx.font = `16px ${mono}`;
    ctx.fillText('EXPLORER', 24, 86);
    ctx.font = `19px ${mono}`;
    TREE.forEach(([depth, name, active], i) => {
      const y = 126 + i * 32;
      if (active) {
        ctx.fillStyle = 'rgba(142, 17, 22, 0.45)';
        ctx.fillRect(0, y - 22, 320, 32);
      }
      ctx.fillStyle = active ? '#f3f0ea' : name.includes('.') ? '#9a9aa0' : '#c9c9cf';
      ctx.fillText(`${name.includes('.') ? '' : '▾ '}${name}`, 24 + depth * 18, y);
    });

    // tabs
    ctx.fillStyle = '#121214';
    ctx.fillRect(320, 48, W - 320, 44);
    ctx.fillStyle = '#0b0b0c';
    ctx.fillRect(320, 48, 200, 44);
    ctx.fillStyle = '#c21a22';
    ctx.fillRect(320, 89, 200, 3);
    ctx.fillStyle = '#f3f0ea';
    ctx.font = `18px ${mono}`;
    ctx.fillText(snippet.file, 344, 77);
    ctx.fillStyle = '#6b6b70';
    ctx.fillText('shaders.ts', 548, 77);

    // code, scrolling slowly up and down
    const visible = Math.floor((H - codeTop - 20) / lineHeight);
    const maxScroll = Math.max(0, snippet.lines.length - visible) * lineHeight;
    const scroll = maxScroll * (0.5 - 0.5 * Math.cos(time * 0.12));
    ctx.save();
    ctx.beginPath();
    ctx.rect(320, codeTop - 24, W - 320, H - codeTop);
    ctx.clip();
    ctx.font = `21px ${mono}`;
    const caretLine = 9;
    snippet.lines.forEach((tokens, i) => {
      const y = codeTop + i * lineHeight - scroll;
      if (y < codeTop - 30 || y > H + 30) return;
      if (i === caretLine) {
        ctx.fillStyle = 'rgba(243, 240, 234, 0.05)';
        ctx.fillRect(320, y - 21, W - 320, lineHeight);
      }
      ctx.fillStyle = i === caretLine ? '#c9c9cf' : '#4a4a4f';
      ctx.textAlign = 'right';
      ctx.fillText(String(snippet.firstLine + i), codeLeft - 6, y);
      ctx.textAlign = 'left';
      let x = codeLeft + 24;
      for (const [text, color] of tokens as [string, string][]) {
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
        x += ctx.measureText(text).width;
      }
      if (i === caretLine && Math.floor(time * 1.8) % 2 === 0) {
        ctx.fillStyle = '#c21a22';
        ctx.fillRect(x + 2, y - 20, 3, 26);
      }
    });
    ctx.restore();

    // status bar
    ctx.fillStyle = '#8e1116';
    ctx.fillRect(0, H - 30, W, 30);
    ctx.fillStyle = '#f3f0ea';
    ctx.font = `16px ${mono}`;
    ctx.fillText('main   TypeScript   UTF-8', 20, H - 10);

    texture.needsUpdate = true;
  }

  return { texture, draw };
}
