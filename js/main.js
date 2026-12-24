import './upload-form.js';
import { getPhotos } from './api.js';
import { renderPictures } from './render.js';
import { initFilters } from './filters.js';

function loadPhotos() {
  getPhotos()
    .then((photos) => {
      renderPictures(photos);
      initFilters(photos);
    })
    .catch(() => {
      const pictures = document.querySelector('.pictures');
      const errorText = document.createElement('p');
      errorText.classList.add('pictures__error', 'data-error');
      errorText.textContent = 'Не удалось загрузить фотографии. Попробуйте перезагрузить страницу.';
      pictures.append(errorText);
    });
}

loadPhotos();
