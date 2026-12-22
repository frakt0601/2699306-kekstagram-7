import { renderPictures } from './render.js';

const RANDOM_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');
const defaultButton = filters.querySelector('#filter-default');
const randomButton = filters.querySelector('#filter-random');
const discussedButton = filters.querySelector('#filter-discussed');

let loadedPhotos = [];

function getRandomPhotos() {
  const shuffled = loadedPhotos.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, RANDOM_COUNT);
}

function getDiscussedPhotos() {
  return loadedPhotos.slice().sort((photoA, photoB) => photoA.comments.length - photoB.comments.length);
}

function setActiveButton(activeButton) {
  filterButtons.forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });

  activeButton.classList.add('img-filters__button--active');
}

function debounce(callback, delay) {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
}

function initFilters(photos) {
  loadedPhotos = photos;
  filters.classList.remove('img-filters--inactive');

  const updatePictures = debounce((filterName) => {
    if (filterName === 'default') {
      renderPictures(loadedPhotos);
    } else if (filterName === 'random') {
      renderPictures(getRandomPhotos());
    } else {
      renderPictures(getDiscussedPhotos());
    }
  }, DEBOUNCE_DELAY);

  defaultButton.addEventListener('click', () => {
    setActiveButton(defaultButton);
    updatePictures('default');
  });

  randomButton.addEventListener('click', () => {
    setActiveButton(randomButton);
    updatePictures('random');
  });

  discussedButton.addEventListener('click', () => {
    setActiveButton(discussedButton);
    updatePictures('discussed');
  });
}

export { initFilters };
