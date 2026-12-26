import './upload-form.js';
import { getPhotos } from './api.js';
import { renderPictures } from './render.js';
import { initFilters } from './filters.js';

const picturesContainerElement = document.querySelector('.pictures');

const showLoadError = () => {
  const errorTextElement = document.createElement('p');
  errorTextElement.classList.add('pictures__error', 'data-error');
  errorTextElement.textContent = 'Не удалось загрузить фотографии. Попробуйте перезагрузить страницу.';
  picturesContainerElement.append(errorTextElement);
};

const loadPhotos = () => {
  getPhotos()
    .then((photos) => {
      renderPictures(photos);
      initFilters(photos);
    })
    .catch(showLoadError);
};

loadPhotos();
