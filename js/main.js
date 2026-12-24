import './upload-form.js';
import { getPhotos } from './api.js';
import { renderPictures } from './render.js';
import { initFilters } from './filters.js';

const picturesContainer = document.querySelector('.pictures');

const showLoadError = () => {
  const errorText = document.createElement('p');
  errorText.classList.add('pictures__error', 'data-error');
  errorText.textContent = 'Не удалось загрузить фотографии. Попробуйте перезагрузить страницу.';
  picturesContainer.append(errorText);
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
