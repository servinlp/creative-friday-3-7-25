import { CanvasTexture } from "three";

export const createGradient = (gradient: { stop: number; color: string }[]) => {
  const canvas = document.createElement("canvas");
  document.body.append(canvas);
  canvas.style = "position: fixed; bottom: 0; left: 0; z-index: 2;";
  canvas.width = 100;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  const style = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.forEach((grad) => {
    const { stop, color } = grad;
    style.addColorStop(stop, color);
  });
  //   style.addColorStop(0, "#fffbf9");
  //   style.addColorStop(0.1, "#ffbc68");
  //   style.addColorStop(0.2, "#ff5600");
  //   style.addColorStop(0.4, "#ff0053");
  //   style.addColorStop(0.8, "#cc00ff");

  ctx.fillStyle = style;
  ctx.fillRect(0, 0, 100, 128);

  return new CanvasTexture(canvas);
};
