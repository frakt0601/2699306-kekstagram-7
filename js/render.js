import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesList = document.querySelector('.pictures');

const createPicture = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);
  const pictureImage = pictureElement.querySelector('.picture__img');

  pictureImage.src = photo.url;
  pictureImage.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const renderPictures = (photos) => {
  const picturesFragment = document.createDocumentFragment();

  picturesList.querySelectorAll('.picture').forEach((picture) => {
    picture.remove();
  });

  photos.forEach((photo) => {
    picturesFragment.append(createPicture(photo));
  });

  picturesList.append(picturesFragment);
};

export { renderPictures };
