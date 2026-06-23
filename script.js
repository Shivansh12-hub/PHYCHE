const frameCount = 284;
const framePath = (frameNumber) =>
  `images/ezgif-frame-${String(frameNumber).padStart(3, '0')}.png`;

const canvas = document.getElementById('sequence-canvas');
const context = canvas.getContext('2d');

const sequenceStage = document.querySelector('.sequence-stage');

function getSequenceHeight() {
  return Math.max(window.innerHeight * 5.4, window.innerHeight + frameCount * 18);
}

function syncSequenceHeight() {
  sequenceStage.style.height = `${getSequenceHeight()}px`;
}

syncSequenceHeight();

const images = Array.from({ length: frameCount }, (_, index) => {
  const image = new Image();
  image.src = framePath(index + 1);
  return image;
});

let currentFrame = 1;
let isPending = false;
let resizeRaf = 0;
let scrollTickStarted = false;

function resizeCanvas() {
  const width = Math.max(1, Math.floor(canvas.clientWidth * window.devicePixelRatio));
  const height = Math.max(1, Math.floor(canvas.clientHeight * window.devicePixelRatio));

  if (canvas.width === width && canvas.height === height) {
    return;
  }

  canvas.width = width;
  canvas.height = height;
  drawFrame(currentFrame);
}

function drawFrame(frameNumber) {
  const image = images[frameNumber - 1];

  if (!image.complete || image.naturalWidth === 0) {
    return;
  }

  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let drawX = 0;
  let drawY = 0;

  if (imageRatio > canvasRatio) {
    drawHeight = canvasWidth / imageRatio;
    drawY = (canvasHeight - drawHeight) / 2;
  } else {
    drawWidth = canvasHeight * imageRatio;
    drawX = (canvasWidth - drawWidth) / 2;
  }

  context.clearRect(0, 0, canvasWidth, canvasHeight);
  context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
}

function updateFrame() {
  const stageTop = sequenceStage.offsetTop;
  const stageScroll = Math.max(1, sequenceStage.offsetHeight - window.innerHeight);
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const progress = Math.min(1, Math.max(0, (scrollTop - stageTop) / stageScroll));
  const nextFrame = Math.min(frameCount, Math.max(1, Math.round(progress * (frameCount - 1)) + 1));

  if (nextFrame === currentFrame) {
    return;
  }

  currentFrame = nextFrame;
  drawFrame(currentFrame);
}

function requestFrameUpdate() {
  if (isPending) {
    return;
  }

  isPending = true;
  window.requestAnimationFrame(() => {
    isPending = false;
    updateFrame();
  });
}

function startScrollTick() {
  if (scrollTickStarted) {
    return;
  }

  scrollTickStarted = true;

  const tick = () => {
    updateFrame();
    window.requestAnimationFrame(tick);
  };

  window.requestAnimationFrame(tick);
}

window.addEventListener('scroll', requestFrameUpdate, { passive: true });
window.addEventListener('resize', () => {
  window.cancelAnimationFrame(resizeRaf);
  resizeRaf = window.requestAnimationFrame(() => {
    syncSequenceHeight();
    resizeCanvas();
    updateFrame();
  });
});

window.addEventListener('load', () => {
  resizeCanvas();
  updateFrame();
  startScrollTick();
});

images[0].addEventListener('load', () => {
  resizeCanvas();
  drawFrame(1);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -10% 0px',
});

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));