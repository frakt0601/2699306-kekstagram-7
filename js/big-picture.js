import { isEscapeKey } from './utils.js';

const COMMENTS_PORTION = 5;
const AVATAR_SIZE = 35;
const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const bigPictureCancel = bigPicture.querySelector('#picture-cancel');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.social__comment-total-count');
const shownCommentsCount = bigPicture.querySelector('.social__comment-shown-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');
const commentsLoader = bigPicture.querySelector('.comments-loader');

let currentComments = [];
let shownComments = 0;

const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const commentAvatar = document.createElement('img');
  commentAvatar.classList.add('social__picture');
  commentAvatar.src = comment.avatar;
  commentAvatar.alt = comment.name;
  commentAvatar.width = AVATAR_SIZE;
  commentAvatar.height = AVATAR_SIZE;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = comment.message;

  commentElement.append(commentAvatar, commentText);

  return commentElement;
};

const updateCommentCount = () => {
  commentsCount.textContent = currentComments.length;
  shownCommentsCount.textContent = shownComments;
};

const showCommentsPortion = () => {
  const commentsPortion = currentComments.slice(shownComments, shownComments + COMMENTS_PORTION);
  const commentsFragment = document.createDocumentFragment();

  commentsPortion.forEach((comment) => {
    commentsFragment.append(createComment(comment));
  });

  socialComments.append(commentsFragment);
  shownComments += commentsPortion.length;

  updateCommentCount();
  commentsLoader.classList.toggle(HIDDEN_CLASS, shownComments >= currentComments.length);
};

function onBigPictureCancelClick() {
  closeBigPicture();
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

function onCommentsLoaderClick() {
  showCommentsPortion();
}

function closeBigPicture() {
  bigPicture.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);

  bigPictureCancel.removeEventListener('click', onBigPictureCancelClick);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  document.removeEventListener('keydown', onDocumentKeydown);
}

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownComments = 0;
  socialComments.textContent = '';

  showCommentsPortion();

  bigPicture.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);

  bigPictureCancel.addEventListener('click', onBigPictureCancelClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
  document.addEventListener('keydown', onDocumentKeydown);
};

export { openBigPicture };
