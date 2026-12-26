import { isEscapeKey } from './utils.js';

const COMMENTS_PORTION = 5;
const AVATAR_SIZE = 35;
const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const bigPictureCancelElement = bigPictureElement.querySelector('#picture-cancel');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsCountElement = bigPictureElement.querySelector('.social__comment-total-count');
const shownCommentsCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');

let currentComments = [];
let shownComments = 0;

const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const commentAvatarElement = document.createElement('img');
  commentAvatarElement.classList.add('social__picture');
  commentAvatarElement.src = comment.avatar;
  commentAvatarElement.alt = comment.name;
  commentAvatarElement.width = AVATAR_SIZE;
  commentAvatarElement.height = AVATAR_SIZE;

  const commentTextElement = document.createElement('p');
  commentTextElement.classList.add('social__text');
  commentTextElement.textContent = comment.message;

  commentElement.append(commentAvatarElement, commentTextElement);

  return commentElement;
};

const updateCommentCount = () => {
  commentsCountElement.textContent = currentComments.length;
  shownCommentsCountElement.textContent = shownComments;
};

const showCommentsPortion = () => {
  const commentsToShow = currentComments.slice(shownComments, shownComments + COMMENTS_PORTION);
  const commentsFragmentElement = document.createDocumentFragment();

  commentsToShow.forEach((comment) => {
    commentsFragmentElement.append(createComment(comment));
  });

  socialCommentsElement.append(commentsFragmentElement);
  shownComments += commentsToShow.length;

  updateCommentCount();
  commentsLoaderElement.classList.toggle(HIDDEN_CLASS, shownComments >= currentComments.length);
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
  bigPictureElement.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);

  bigPictureCancelElement.removeEventListener('click', onBigPictureCancelClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  document.removeEventListener('keydown', onDocumentKeydown);
}

const openBigPicture = (photo) => {
  bigPictureImageElement.src = photo.url;
  bigPictureImageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  socialCaptionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownComments = 0;
  socialCommentsElement.textContent = '';

  showCommentsPortion();

  bigPictureElement.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);

  bigPictureCancelElement.addEventListener('click', onBigPictureCancelClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
  document.addEventListener('keydown', onDocumentKeydown);
};

export { openBigPicture };
