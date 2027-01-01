/*
 * Draws a project card (same layout as ProjectCard) into an image, so canvas
 * carousels such as FlexCarousel can show it. Returns an object URL.
 */

const W = 2000;
const H = 980;
const PAD = 24;
const GAP = 64;
const RADIUS = 44;

const FONTS = {
  mono: "500 27px 'JetBrains Mono', monospace",
  title: "500 80px 'Schibsted Grotesk', sans-serif",
  tagline: "500 48px 'Schibsted Grotesk', sans-serif",
  story: "400 36px 'Schibsted Grotesk', sans-serif",
  link: "400 30px 'JetBrains Mono', monospace",
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

let fontsReady;
function ensureFonts() {
  if (!fontsReady) {
    fontsReady = Promise.all(
      Object.values(FONTS).map((f) => document.fonts.load(f).catch(() => null)),
    ).then(() => document.fonts.ready);
  }
  return fontsReady;
}

function finish(canvas) {
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.92)).then((blob) =>
    URL.createObjectURL(blob),
  );
}

function drawCover(ctx, img, x, y, w, h, r) {
  ctx.save();
  roundRect(ctx, x, y, w, h, r);
  ctx.clip();
  ctx.fillStyle = '#f1eee6';
  ctx.fillRect(x, y, w, h);
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y, dw, dh);
  ctx.restore();
}

/* Where the cover sits on the drawn card, so a film can be played in the same place. */
export function coverBox(stacked) {
  const w = stacked ? 1000 - PAD * 2 : Math.round((W - PAD * 2 - GAP) * 0.608);
  const h = stacked ? Math.round(w / (16 / 10.5)) : H - PAD * 2;
  return { x: PAD, y: PAD, w, h, r: RADIUS - 16 };
}

function drawShell(ctx, w, h) {
  roundRect(ctx, 1, 1, w - 2, h - 2, RADIUS);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#e8e4da';
  ctx.stroke();
}

/* Phone version: image on top, story underneath. */
async function drawStacked(project, img) {
  const CW = 1000;
  const IW = CW - PAD * 2;
  const IH = Math.round(IW / (16 / 10.5));
  const F = {
    mono: "500 26px 'JetBrains Mono', monospace",
    title: "500 66px 'Schibsted Grotesk', sans-serif",
    tagline: "500 44px 'Schibsted Grotesk', sans-serif",
    story: "400 33px 'Schibsted Grotesk', sans-serif",
    link: "400 29px 'JetBrains Mono', monospace",
  };
  const x = PAD + 28;
  const maxW = CW - x * 2;

  const probe = document.createElement('canvas').getContext('2d');
  probe.font = F.tagline;
  const tag = project.tagline ? wrap(probe, project.tagline, maxW) : [];
  probe.font = F.story;
  const story = wrap(probe, project.story, maxW);
  const textH = 26 + 34 + 66 + 26 + (tag.length ? tag.length * 60 + 30 : 0) + story.length * 54 + 44 + 29;
  const CH = PAD + IH + 56 + textH + 60;

  const canvas = document.createElement('canvas');
  canvas.width = CW;
  canvas.height = CH;
  const ctx = canvas.getContext('2d');
  const spacing = (px) => {
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${px}px`;
  };
  drawShell(ctx, CW, CH);
  drawCover(ctx, img, PAD, PAD, IW, IH, RADIUS - 16);

  let y = PAD + IH + 56;
  ctx.font = F.mono;
  ctx.fillStyle = '#6b685f';
  spacing(3.6);
  ctx.fillText(project.category.toUpperCase(), x, y + 22);
  spacing(0);
  y += 26 + 34;
  ctx.font = F.title;
  ctx.fillStyle = '#141413';
  ctx.fillText(project.title, x, y + 54);
  y += 66 + 26;
  ctx.font = F.tagline;
  ctx.fillStyle = '#57554f';
  tag.forEach((line, i) => ctx.fillText(line, x, y + 42 + i * 60));
  y += (tag.length ? tag.length * 60 + 30 : 0);
  ctx.font = F.story;
  story.forEach((line, i) => ctx.fillText(line, x, y + 32 + i * 54));
  y += story.length * 54 + 44;
  ctx.font = F.link;
  ctx.fillStyle = '#141413';
  ctx.fillText(project.href ? `Open ${project.title} ↗` : 'View case study →', x, y + 26);
  return finish(canvas);
}

export async function drawProjectCard(project, { stacked = false } = {}) {
  if (stacked) {
    const [img] = await Promise.all([loadImage(project.cover), ensureFonts()]);
    return drawStacked(project, img);
  }

  const [img] = await Promise.all([loadImage(project.cover), ensureFonts()]);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const spacing = (px) => {
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${px}px`;
  };

  // card
  roundRect(ctx, 1, 1, W - 2, H - 2, RADIUS);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#e8e4da';
  ctx.stroke();

  // the work, cover-fitted and anchored to the top
  const mw = Math.round((W - PAD * 2 - GAP) * 0.608);
  const mh = H - PAD * 2;
  ctx.save();
  roundRect(ctx, PAD, PAD, mw, mh, RADIUS - 16);
  ctx.clip();
  ctx.fillStyle = '#f1eee6';
  ctx.fillRect(PAD, PAD, mw, mh);
  const scale = Math.max(mw / img.naturalWidth, mh / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.drawImage(img, PAD + (mw - dw) / 2, PAD, dw, dh);
  ctx.restore();

  // the story: measure first, then centre the block vertically
  const x = PAD + mw + GAP;
  const maxW = W - x - 72;
  ctx.textBaseline = 'alphabetic';

  ctx.font = FONTS.tagline;
  const taglineLines = project.tagline ? wrap(ctx, project.tagline, maxW) : [];
  ctx.font = FONTS.story;
  const storyLines = wrap(ctx, project.story, maxW);

  const blocks = [
    { h: 27, gap: 40 }, // category
    { h: 80, gap: 30 }, // title
    { h: taglineLines.length * 68, gap: taglineLines.length ? 40 : 0 },
    { h: storyLines.length * 60, gap: 64 },
    { h: 30, gap: 0 }, // link
  ];
  const total = blocks.reduce((sum, b) => sum + b.h + b.gap, 0);
  let y = (H - total) / 2;

  ctx.font = FONTS.mono;
  ctx.fillStyle = '#6b685f';
  spacing(3.4);
  ctx.fillText(project.category.toUpperCase(), x, y + 24);
  spacing(0);
  y += blocks[0].h + blocks[0].gap;

  ctx.font = FONTS.title;
  ctx.fillStyle = '#141413';
  spacing(-1);
  ctx.fillText(project.title, x, y + 66);
  spacing(0);
  y += blocks[1].h + blocks[1].gap;

  ctx.font = FONTS.tagline;
  ctx.fillStyle = '#57554f';
  taglineLines.forEach((line, i) => ctx.fillText(line, x, y + 48 + i * 68));
  y += blocks[2].h + blocks[2].gap;

  ctx.font = FONTS.story;
  ctx.fillStyle = '#57554f';
  storyLines.forEach((line, i) => ctx.fillText(line, x, y + 34 + i * 60));
  y += blocks[3].h + blocks[3].gap;

  ctx.font = FONTS.link;
  ctx.fillStyle = '#141413';
  ctx.fillText(project.href ? `Open ${project.title} ↗` : 'View case study →', x, y + 27);

  return finish(canvas);
}
