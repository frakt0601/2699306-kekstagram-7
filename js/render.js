import { openBigPicture } from './big-picture.js';

const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const picturesListElement = document.querySelector('.pictures');

const createPicture = (photo) => {
  const pictureElement = pictureTemplateElement.cloneNode(true);
  const pictureImageElement = pictureElement.querySelector('.picture__img');

  pictureImageElement.src = photo.url;
  pictureImageElement.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const renderPictures = (photos) => {
  const picturesFragmentElement = document.createDocumentFragment();

  picturesListElement.querySelectorAll('.picture').forEach((pictureElement) => {
    pictureElement.remove();
  });

  photos.forEach((photo) => {
    picturesFragmentElement.append(createPicture(photo));
  });

  picturesListElement.append(picturesFragmentElement);
};

export { renderPictures };
