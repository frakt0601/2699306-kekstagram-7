const effectRadios = document.querySelectorAll('.effects__radio');
const effectLevelBlock = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const previewImage = document.querySelector('.img-upload__preview img');

const DEFAULT_EFFECT = 'none';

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

function applyEffect() {
  const effect = EFFECTS[currentEffect];

  if (effect.filter === '') {
    previewImage.style.filter = '';
    return;
  }

  const level = Number(sliderElement.noUiSlider.get());

  effectLevelValue.value = level;
  previewImage.style.filter = `${effect.filter}(${level}${effect.unit})`;
}

function createSlider(effect) {
  noUiSlider.create(sliderElement, {
    range: {
      min: effect.min,
      max: effect.max,
    },
    start: effect.max,
    step: effect.step,
    connect: 'lower',
  });

  sliderElement.noUiSlider.on('update', applyEffect);
}

function setEffect(effectName) {
  currentEffect = effectName;

  const effect = EFFECTS[effectName];

  if (effect.filter === '') {
    effectLevelBlock.classList.add('hidden');
    effectLevelValue.value = '';
    previewImage.style.filter = '';
    return;
  }

  effectLevelBlock.classList.remove('hidden');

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

  applyEffect();
}

function resetEffects() {
  const defaultRadio = document.querySelector('.effects__radio[value="none"]');
  defaultRadio.checked = true;
  setEffect(DEFAULT_EFFECT);
}

effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    setEffect(radio.value);
  });
});

export { resetEffects };
