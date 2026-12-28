import * as T from "three";
export function buildWall() {
  const tile = document.createElement("canvas");
  tile.width = 1024;
  tile.height = 512;
  const ctx = tile.getContext("2d")!;
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, tile.width, tile.height);
  ctx.fillStyle = ctx.strokeStyle = "white";
  ctx.font = "700 116px Arial";
  ctx.lineWidth = 2;
  for (let y = 0; y < 3; y++) {
    for (let x = -1; x < 3; x++) {
      const left = x * 512 - y * 137;
      if ((x + y) % 2) ctx.fillText("WORKS", left, 128 + y * 170);
      else ctx.strokeText("WORKS", left, 128 + y * 170);
    }
  }
  const texture = new T.CanvasTexture(tile);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  return texture;
}
