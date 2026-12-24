const scaleInput = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const DEFAULT_SCALE = 100;
const PERCENT_DIVIDER = 100;

const applyScale = (scale) => {
  scaleInput.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / PERCENT_DIVIDER})`;
};

const clampScale = (scale) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

const changeScale = (delta) => {
  const currentScale = parseInt(scaleInput.value, 10);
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

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

export { resetScale };
