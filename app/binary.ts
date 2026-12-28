export function binaryTrail(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const cells = new Map<
    number,
    { x: number; y: number; birth: number; seed: number }
  >();
  let last: { x: number; y: number; time: number } | undefined;
  function move(x: number, y: number) {
    const time = performance.now();
    const from = last && time - last.time < 140 ? last : { x, y };
    const count = Math.min(
      32,
      Math.ceil(Math.hypot(x - from.x, y - from.y) / 24) || 1,
    );
    for (let i = 1; i <= count; i++) {
      const cx = Math.round((from.x + ((x - from.x) * i) / count) / 13);
      const cy = Math.round((from.y + ((y - from.y) * i) / count) / 13);
      for (let j = 0; j < 3; j++) {
        const col = cx + Math.round((Math.random() - 0.5) * 3);
        const row = cy + Math.round((Math.random() - 0.5) * 5);
        cells.set(row * 65536 + col, {
          x: col * 13,
          y: row * 13,
          birth: time,
          seed: Math.random(),
        });
      }
    }
    last = { x, y, time };
  }
  function draw(now: number, enabled: boolean) {
    if (!ctx || !cells.size) return false;
    if (!enabled) {
      cells.clear();
      last = undefined;
    }
    const ratio = Math.min(devicePixelRatio, 2);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.scale(ratio, ratio);
    ctx.font = '13px "IBM Plex Mono", monospace';
    ctx.fillStyle = "#168299";
    for (const [key, cell] of cells) {
      const age = Math.max(0, now - cell.birth);
      const t = age / (440 + cell.seed * 490);
      if (t >= 1) {
        cells.delete(key);
        continue;
      }
      ctx.globalAlpha = (0.7 + 0.3 * cell.seed) * (1 - t) ** 1.35;
      const digit = String(Math.floor(cell.seed * 37 + age / 95) % 2);
      const top = cell.y - 12 * t;
      ctx.fillText(digit, cell.x, top);
    }
    return cells.size > 0;
  }
  return { move, draw };
}
