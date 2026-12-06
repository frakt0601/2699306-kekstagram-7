const scaleInput = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const DEFAULT_SCALE = 100;

function applyScale(scale) {
  scaleInput.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / 100})`;
}

function changeScale(delta) {
  const currentScale = parseInt(scaleInput.value, 10);
  let newScale = currentScale + delta;

  if (newScale < MIN_SCALE) {
    newScale = MIN_SCALE;
  }

  if (newScale > MAX_SCALE) {
    newScale = MAX_SCALE;
  }

  applyScale(newScale);
}

function resetScale() {
  applyScale(DEFAULT_SCALE);
}

smallerButton.addEventListener('click', () => {
  changeScale(-SCALE_STEP);
});

biggerButton.addEventListener('click', () => {
  changeScale(SCALE_STEP);
});

export { resetScale };
