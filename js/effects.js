const effectRadios = document.querySelectorAll('.effects__radio');
const effectLevelBlock = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const previewImage = document.querySelector('.img-upload__preview img');
const defaultEffectRadio = document.querySelector('.effects__radio[value="none"]');

const DEFAULT_EFFECT = 'none';
const HIDDEN_CLASS = 'hidden';

const EFFECTS = {
  none: {
    filter: '',
    unit: '',
    min: 0,
    max: 1,
    step: 0.1,
  },
  chrome: {
    filter: 'grayscale',
    unit: '',
    min: 0,
    max: 1,
    step: 0.1,
  },
  sepia: {
    filter: 'sepia',
    unit: '',
    min: 0,
    max: 1,
    step: 0.1,
  },
  marvin: {
    filter: 'invert',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
  },
  phobos: {
    filter: 'blur',
    unit: 'px',
    min: 0,
    max: 3,
    step: 0.1,
  },
  heat: {
    filter: 'brightness',
    unit: '',
    min: 1,
    max: 3,
    step: 0.1,
  },
};

let currentEffect = DEFAULT_EFFECT;

const onSliderUpdate = () => {
  const effect = EFFECTS[currentEffect];

  if (effect.filter === '') {
    previewImage.style.filter = '';
    return;
  }

  const level = Number(sliderElement.noUiSlider.get());

  effectLevelValue.value = level;
  previewImage.style.filter = `${effect.filter}(${level}${effect.unit})`;
};

const createSlider = (effect) => {
  noUiSlider.create(sliderElement, {
    range: {
      min: effect.min,
      max: effect.max,
    },
    start: effect.max,
    step: effect.step,
    connect: 'lower',
  });

  sliderElement.noUiSlider.on('update', onSliderUpdate);
};

const setEffect = (effectName) => {
  currentEffect = effectName;

  const effect = EFFECTS[effectName];

  if (effect.filter === '') {
    effectLevelBlock.classList.add(HIDDEN_CLASS);
    effectLevelValue.value = '';
    previewImage.style.filter = '';
    return;
  }

  effectLevelBlock.classList.remove(HIDDEN_CLASS);

  if (!sliderElement.noUiSlider) {
    createSlider(effect);
  } else {
    sliderElement.noUiSlider.updateOptions({
      range: {
        min: effect.min,
        max: effect.max,
      },
      start: effect.max,
      step: effect.step,
    });
  }

  onSliderUpdate();
};

const resetEffects = () => {
  defaultEffectRadio.checked = true;
  setEffect(DEFAULT_EFFECT);
};

const onEffectChange = (evt) => {
  setEffect(evt.target.value);
};

effectRadios.forEach((radio) => {
  radio.addEventListener('change', onEffectChange);
});

export { resetEffects };
