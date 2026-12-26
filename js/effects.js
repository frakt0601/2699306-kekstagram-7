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

const effectRadioElements = document.querySelectorAll('.effects__radio');
const effectLevelBlockElement = document.querySelector('.img-upload__effect-level');
const effectLevelValueElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const previewImageElement = document.querySelector('.img-upload__preview img');
const defaultEffectRadioElement = document.querySelector('.effects__radio[value="none"]');

let currentEffect = DEFAULT_EFFECT;

const onSliderUpdate = () => {
  const effect = EFFECTS[currentEffect];

  if (effect.filter === '') {
    previewImageElement.style.filter = '';
    return;
  }

  const level = Number(sliderElement.noUiSlider.get());

  effectLevelValueElement.value = level;
  previewImageElement.style.filter = `${effect.filter}(${level}${effect.unit})`;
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
    effectLevelBlockElement.classList.add(HIDDEN_CLASS);
    effectLevelValueElement.value = '';
    previewImageElement.style.filter = '';
    return;
  }

  effectLevelBlockElement.classList.remove(HIDDEN_CLASS);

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
  defaultEffectRadioElement.checked = true;
  setEffect(DEFAULT_EFFECT);
};

const onEffectChange = (evt) => {
  setEffect(evt.target.value);
};

const addEffectsListeners = () => {
  effectRadioElements.forEach((radioElement) => {
    radioElement.addEventListener('change', onEffectChange);
  });
};

const removeEffectsListeners = () => {
  effectRadioElements.forEach((radioElement) => {
    radioElement.removeEventListener('change', onEffectChange);
  });
};

export { resetEffects, addEffectsListeners, removeEffectsListeners };
