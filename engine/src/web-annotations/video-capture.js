/// <reference lib="dom" />
const SCALE = 4;
/** Video keeps colour at half size: each game pixel becomes a block, so its colour is its own. */
export function captureVideo(canvas, video) {
  const copy = canvas.ownerDocument.createElement("canvas");
  copy.width = canvas.width * SCALE;
  copy.height = canvas.height * SCALE;
  const context = copy.getContext("2d", { alpha: false });
  context.imageSmoothingEnabled = false;
  const stream = copy.captureStream(60);
  const render = video.renderTexture;
  const draw = () => context.drawImage(canvas, 0, 0, copy.width, copy.height);
  video.renderTexture = () => {
    render.call(video);
    draw();
  };
  draw();
  return {
    stream,
    width: copy.width,
    height: copy.height,
    release() {
      video.renderTexture = render;
    },
  };
}
