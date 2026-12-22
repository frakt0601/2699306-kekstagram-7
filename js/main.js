import './upload-form.js';
import { getPhotos } from './api.js';
import { renderPictures } from './render.js';

getPhotos()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch(() => {
    const pictures = document.querySelector('.pictures');
    const errorText = document.createElement('p');
    errorText.classList.add('pictures__error');
    errorText.textContent = 'Не удалось загрузить фотографии. Попробуйте перезагрузить страницу.';
    pictures.append(errorText);
  });
