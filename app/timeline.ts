import { starts } from "./data";
import { binaryTrail } from "./binary";
import type { createScene } from "./scene";
const clamp = (v: number) => Math.max(0, Math.min(1, v));
export function animate(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!;
  const trail = binaryTrail(root.querySelector<HTMLCanvasElement>(".binary")!);
  const panes = Array.from(root.querySelectorAll<HTMLElement>("[data-pane]"));
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".preview"));
  const steps = Array.from(
    root.querySelectorAll<HTMLButtonElement>(".steps button"),
  );
  const light = root.querySelector<HTMLElement>(".light")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = canvas.parentElement!;
  const start = performance.now();
  let skipped = reduced.matches || scrollY > 0;
  let ageOffset = skipped ? 7 : 0;
  let lastDraw = 0;
  const skip = () => {
    skipped = true;
    stage.classList.add("skip");
  };
  if (skipped) skip();
  let previousTime = 0,
    slowFrames = 0;
  let scene: ReturnType<typeof createScene>,
    disposed = false,
    frame = 0,
    t = 0,
    x = 0,
    y = 0,
    mx = 0,
    my = 0;
  function progress() {
    return scrollY / (root.offsetHeight / starts[6]);
  }
  function update(now: number) {
    frame = 0;
    if (document.hidden) return;
    const dest = progress(),
      snap = reduced.matches || Math.abs(dest - t) > 3;
    if (dest > 0.02 && !skipped) {
      ageOffset = Math.max(0, 7 - (now - start) / 1000);
      skip();
    }
    const dt = previousTime ? Math.min(100, now - previousTime) : 16;
    const old = t;
    t +=
      (dest - t) *
      (snap || Math.abs(dest - t) < 0.001
        ? 1
        : 1 - Math.exp(-dt / (dest < 1.5 ? 165 : 106)));
    const follow = 1 - Math.exp(-dt / 120);
    x += (mx - x) * follow;
    y += (my - y) * follow;
    // Keep the final project visible until the diagonal wipe reaches it.
    const portrait = innerWidth < innerHeight;
    const white =
      clamp((t - (portrait ? 10.68 : 10.54)) / 0.47) -
      clamp((t - 19.45) / 0.35);
    if (t !== old || (previousTime === 0 && lastDraw === 0) || layoutDirty) {
      layoutDirty = false;
      light.style.clipPath =
        "polygon(0 " +
        (100 - 120 * white) +
        "%,100% " +
        (120 - 120 * white) +
        "%,100% 100%,0 100%)";
      root.classList.toggle("pale", white > 0.7);
      steps.forEach((b, i) =>
        b.classList.toggle("current", t >= starts[i] && t < starts[i + 1]),
      );
      for (const p of panes) {
        const [a, b] = p.dataset.pane!.split(",").map(Number);
        const duration = p.matches(".hero,.offer")
          ? 0.105
          : p.matches(".work,.service,.method,.tool")
            ? 0.2
            : 0.45;
        const f = Math.min(
          clamp((t - a) / duration),
          clamp((b - t) / duration),
        );
        p.style.opacity = String(f);
        p.inert = f < 0.45;
        p.style.visibility = f ? "visible" : "hidden";
        p.style.translate = reduced.matches
          ? "none"
          : "0 " + (t < a + duration ? 1 : -1) * (1 - f) * 65 + "px";
      }
      cards.forEach((card, i) => {
        const offset =
          i -
          Math.min(6.08, (t - 4.05) / 0.9) -
          (portrait ? clamp((t - 9.94) / 0.92) * 0.76 : 0);
        card.style.transform =
          "translateX(" +
          offset * 112 +
          "%) translateZ(" +
          -Math.abs(offset) * 120 +
          "px) rotateY(" +
          Math.max(-55, Math.min(55, -offset * 29)) +
          "deg)";
        card.style.opacity = String(clamp(1.4 - Math.abs(offset) * 0.75));
        card.inert = Math.abs(offset) > 0.55;
      });
    }
    const residual = Math.abs(t - dest) + Math.abs(mx - x) + Math.abs(my - y);
    if (residual < 0.006 || reduced.matches) slowFrames = 0;
    else if (previousTime && now - previousTime > 34) slowFrames++;
    previousTime = residual > 0.001 ? now : 0;
    const idle = !!scene && t < 3.35 && !reduced.matches;
    if (scene && t < 27.83 && white < 1) {
      const seconds = (now - start) / 1000;
      const age = seconds + ageOffset;
      const animating = idle && age < 6.5;
      if (
        !idle ||
        residual > 0.001 ||
        animating ||
        now - lastDraw >= 1000 / 24
      ) {
        scene.draw(
          t,
          x,
          y,
          slowFrames >= 2,
          reduced.matches ? 8 : age,
          reduced.matches,
        );
        lastDraw = now;
      }
    }
    const tracing = trail.draw(now, !reduced.matches);
    if (residual > 0.001 || idle || tracing) schedule();
  }
  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(update);
  }
  function pointer(e: PointerEvent) {
    if (!reduced.matches && e.pointerType === "mouse") {
      const bounds = stage.getBoundingClientRect();
      trail.move(e.clientX - bounds.left, e.clientY - bounds.top);
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      schedule();
    }
  }
  let layoutDirty = true;
  function resize() {
    layoutDirty = true;
    scene?.resize();
    t = progress();
    schedule();
  }
  function jump(i: number) {
    window.scrollTo({
      top:
        ([1.65, 4.05, 11.15, 13.4, 16.4, 21.4][i] * root.offsetHeight) /
        starts[6],
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }
  steps.forEach((b, i) => (b.onclick = () => jump(i)));
  resize();
  import("./scene")
    .then((mod) => {
      if (disposed) return;
      scene = mod.createScene(canvas);
      if (scene) root.classList.add("ready");
      schedule();
    })
    .catch(() => root.classList.add("fallback"));
  window.addEventListener("scroll", schedule);
  window.addEventListener("resize", resize);
  stage.addEventListener("pointermove", pointer);
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  canvas.addEventListener("webglcontextrestored", resize);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    scene?.dispose();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", resize);
    stage.removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", schedule);
    reduced.removeEventListener("change", schedule);
    canvas.removeEventListener("webglcontextrestored", resize);
  };
}
