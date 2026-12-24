const COMMENTS_PORTION = 5;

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

function createComment(comment) {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const commentAvatar = document.createElement('img');
  commentAvatar.classList.add('social__picture');
  commentAvatar.src = comment.avatar;
  commentAvatar.alt = comment.name;
  commentAvatar.width = 35;
  commentAvatar.height = 35;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = comment.message;

  commentElement.append(commentAvatar, commentText);

  return commentElement;
}

function updateCommentCount() {
  commentsCount.textContent = currentComments.length;
  shownCommentsCount.textContent = shownComments;
}

function showCommentsPortion() {
  const commentsPortion = currentComments.slice(shownComments, shownComments + COMMENTS_PORTION);

  commentsPortion.forEach((comment) => {
    socialComments.append(createComment(comment));
  });

  shownComments += commentsPortion.length;

  updateCommentCount();

  if (shownComments >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function openBigPicture(photo) {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownComments = 0;
  socialComments.textContent = '';

  showCommentsPortion();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

bigPictureCancel.addEventListener('click', () => {
  closeBigPicture();
});

commentsLoader.addEventListener('click', () => {
  showCommentsPortion();
});

document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !bigPicture.classList.contains('hidden')) {
    closeBigPicture();
  }
});

export { openBigPicture };
