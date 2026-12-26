import { renderPictures } from './render.js';
import { debounce } from './utils.js';

const RANDOM_COUNT = 10;
const DEBOUNCE_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filtersElement = document.querySelector('.img-filters');
const filterButtonElements = filtersElement.querySelectorAll('.img-filters__button');
const defaultButtonElement = filtersElement.querySelector('#filter-default');
const randomButtonElement = filtersElement.querySelector('#filter-random');
const discussedButtonElement = filtersElement.querySelector('#filter-discussed');

let loadedPhotos = [];
let discussedPhotos = [];
let activeButtonElement = defaultButtonElement;

const getRandomPhotos = () => {
  const shuffledPhotos = loadedPhotos.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, RANDOM_COUNT);
};

const getDiscussedPhotos = (photos) => photos.slice().sort((firstPhoto, secondPhoto) => (
  secondPhoto.comments.length - firstPhoto.comments.length
));

const setActiveButton = (buttonElement) => {
  activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
  buttonElement.classList.add(ACTIVE_BUTTON_CLASS);
  activeButtonElement = buttonElement;
};

const updatePictures = debounce((filterName) => {
  if (filterName === 'default') {
    renderPictures(loadedPhotos);
  } else if (filterName === 'random') {
    renderPictures(getRandomPhotos());
  } else {
    renderPictures(discussedPhotos);
  }
}, DEBOUNCE_DELAY);

const applyFilter = (buttonElement, filterName) => {
  setActiveButton(buttonElement);
  updatePictures(filterName);
};

const onDefaultButtonClick = () => {
  applyFilter(defaultButtonElement, 'default');
};

const onRandomButtonClick = () => {
  applyFilter(randomButtonElement, 'random');
};

const onDiscussedButtonClick = () => {
  applyFilter(discussedButtonElement, 'discussed');
};

const initFilters = (photos) => {
  loadedPhotos = photos;
  discussedPhotos = getDiscussedPhotos(photos);

  filtersElement.classList.remove('img-filters--inactive');

  defaultButtonElement.addEventListener('click', onDefaultButtonClick);
  randomButtonElement.addEventListener('click', onRandomButtonClick);
  discussedButtonElement.addEventListener('click', onDiscussedButtonClick);
};

filterButtonElements.forEach((buttonElement) => {
  buttonElement.classList.remove(ACTIVE_BUTTON_CLASS);
});
activeButtonElement.classList.add(ACTIVE_BUTTON_CLASS);

export { initFilters };
