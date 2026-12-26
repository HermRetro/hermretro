/// <reference lib="dom" />
const SCALE = 4;
const FRAME_RATE = 60;
/** Video keeps colour at half size: each game pixel becomes a block, so its colour is its own. */
export function captureVideo(canvas, video) {
  const copy = canvas.ownerDocument.createElement("canvas");
  copy.width = canvas.width * SCALE;
  copy.height = canvas.height * SCALE;
  const context = copy.getContext("2d", { alpha: false });
  context.imageSmoothingEnabled = false;
  const stream = copy.captureStream(FRAME_RATE);
  const render = video.renderTexture;
  let idle = false;
  const draw = () => context.drawImage(canvas, 0, 0, copy.width, copy.height);
  video.renderTexture = () => {
    render.call(video);
    draw();
    idle = false;
  };
  draw();
  // Keep a still picture through the silent tail if the recording ends while paused.
  const repeat = setInterval(() => {
    if (idle) context.drawImage(copy, 0, 0, copy.width, copy.height);
    idle = true;
  }, 1000 / FRAME_RATE);
  return {
    stream,
    width: copy.width,
    height: copy.height,
    release() {
      clearInterval(repeat);
      video.renderTexture = render;
    },
  };
}
