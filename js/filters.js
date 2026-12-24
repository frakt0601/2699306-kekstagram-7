import { renderPictures } from './render.js';
import { debounce } from './utils.js';

const RANDOM_COUNT = 10;
const DEBOUNCE_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');
const defaultButton = filters.querySelector('#filter-default');
const randomButton = filters.querySelector('#filter-random');
const discussedButton = filters.querySelector('#filter-discussed');

let loadedPhotos = [];
let activeButton = defaultButton;

const getRandomPhotos = () => {
  const shuffledPhotos = loadedPhotos.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, RANDOM_COUNT);
};

const getDiscussedPhotos = () => loadedPhotos.slice().sort((photoA, photoB) => photoB.comments.length - photoA.comments.length);

const setActiveButton = (button) => {
  activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
  button.classList.add(ACTIVE_BUTTON_CLASS);
  activeButton = button;
};

const updatePictures = debounce((filterName) => {
  if (filterName === 'default') {
    renderPictures(loadedPhotos);
  } else if (filterName === 'random') {
    renderPictures(getRandomPhotos());
  } else {
    renderPictures(getDiscussedPhotos());
  }
}, DEBOUNCE_DELAY);

const onDefaultButtonClick = () => {
  setActiveButton(defaultButton);
  updatePictures('default');
};

const onRandomButtonClick = () => {
  setActiveButton(randomButton);
  updatePictures('random');
};

const onDiscussedButtonClick = () => {
  setActiveButton(discussedButton);
  updatePictures('discussed');
};

const initFilters = (photos) => {
  loadedPhotos = photos;
  filters.classList.remove('img-filters--inactive');
};

filterButtons.forEach((button) => {
  button.classList.remove(ACTIVE_BUTTON_CLASS);
});
activeButton.classList.add(ACTIVE_BUTTON_CLASS);

defaultButton.addEventListener('click', onDefaultButtonClick);
randomButton.addEventListener('click', onRandomButtonClick);
discussedButton.addEventListener('click', onDiscussedButtonClick);

export { initFilters };
