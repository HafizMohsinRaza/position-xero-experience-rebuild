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
      Math.ceil(Math.hypot(x - from.x, y - from.y) / 14) || 1,
    );
    for (let i = 1; i <= count; i++) {
      const cx = Math.round((from.x + ((x - from.x) * i) / count) / 13);
      const cy = Math.round((from.y + ((y - from.y) * i) / count) / 16);
      for (let j = 0; j < 9; j++) {
        const col = cx + Math.round((Math.random() - 0.5) * 6);
        const row = cy + Math.round((Math.random() - 0.5) * 4);
        cells.set(row * 65536 + col, {
          x: col * 13,
          y: row * 16,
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
    ctx.font = "bold 12px monospace";
    // Keep the cyan strokes readable on white panels and project imagery.
    ctx.strokeStyle = "rgba(0, 42, 71, .8)";
    ctx.lineWidth = 2;
    for (const [key, cell] of cells) {
      const age = Math.max(0, now - cell.birth);
      const t = age / (440 + cell.seed * 490);
      if (t >= 1) {
        cells.delete(key);
        continue;
      }
      ctx.globalAlpha = (1 - t) ** 1.6;
      ctx.fillStyle = cell.seed > 0.75 ? "#d7fcff" : "#21e5fc";
      const digit = String(Math.floor(cell.seed * 37 + age / 95) % 2);
      const top = cell.y - 12 * t;
      ctx.strokeText(digit, cell.x, top);
      ctx.fillText(digit, cell.x, top);
    }
    return cells.size > 0;
  }
  return { move, draw };
}
