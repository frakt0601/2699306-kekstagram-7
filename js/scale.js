const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const DEFAULT_SCALE = 100;
const PERCENT_DIVIDER = 100;

const scaleInputElement = document.querySelector('.scale__control--value');
const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const previewImageElement = document.querySelector('.img-upload__preview img');

const applyScale = (scale) => {
  scaleInputElement.value = `${scale}%`;
  previewImageElement.style.transform = `scale(${scale / PERCENT_DIVIDER})`;
};

const clampScale = (scale) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

const changeScale = (delta) => {
  const currentScale = parseInt(scaleInputElement.value, 10);
  applyScale(clampScale(currentScale + delta));
};

const resetScale = () => {
  applyScale(DEFAULT_SCALE);
};

const onSmallerButtonClick = () => {
  changeScale(-SCALE_STEP);
};

const onBiggerButtonClick = () => {
  changeScale(SCALE_STEP);
};

const addScaleListeners = () => {
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
};

const removeScaleListeners = () => {
  smallerButtonElement.removeEventListener('click', onSmallerButtonClick);
  biggerButtonElement.removeEventListener('click', onBiggerButtonClick);
};

export { resetScale, addScaleListeners, removeScaleListeners };
