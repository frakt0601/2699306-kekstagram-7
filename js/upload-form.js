import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendPhoto } from './api.js';
import { showMessage } from './message.js';
import { isEscapeKey } from './utils.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const HASHTAGS_MAX_COUNT = 5;
const HASHTAG_MAX_LENGTH = 20;
const COMMENT_MAX_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]+$/i;
const MESSAGE_SELECTOR = '.success, .error';
const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';

const getHashtags = () => {
  const value = hashtagsInput.value.trim();

  return value === '' ? [] : value.split(/\s+/);
};

const areHashtagsValid = () => getHashtags().every((hashtag) => (
  hashtag.length <= HASHTAG_MAX_LENGTH && HASHTAG_PATTERN.test(hashtag)
));

const areHashtagsUnique = () => {
  const hashtags = getHashtags().map((hashtag) => hashtag.toLowerCase());

  return new Set(hashtags).size === hashtags.length;
};

const isHashtagsCountValid = () => getHashtags().length <= HASHTAGS_MAX_COUNT;

const isCommentValid = () => descriptionInput.value.length <= COMMENT_MAX_LENGTH;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error',
});

const validatedInputs = [hashtagsInput, descriptionInput];

pristine.addValidator(
  hashtagsInput,
  areHashtagsValid,
  'Хэш-тег начинается с #, состоит из букв и цифр и не длиннее 20 символов'
);

pristine.addValidator(
  hashtagsInput,
  areHashtagsUnique,
  'Хэш-теги не должны повторяться'
);

pristine.addValidator(
  hashtagsInput,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хэш-тегов'
);

pristine.addValidator(
  descriptionInput,
  isCommentValid,
  'Комментарий не может быть длиннее 140 символов'
);

const showPreview = (file) => {
  const previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const resetPreview = () => {
  previewImage.src = DEFAULT_PREVIEW_SRC;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
};

const onDocumentKeydown = (evt) => {
  if (!isEscapeKey(evt)) {
    return;
  }

  if (uploadOverlay.classList.contains(HIDDEN_CLASS)) {
    return;
  }

  if (document.querySelector(MESSAGE_SELECTOR)) {
    return;
  }

  closeUploadForm();
};

const openUploadForm = () => {
  resetScale();
  resetEffects();
  uploadOverlay.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);
  document.addEventListener('keydown', onDocumentKeydown);
};

function closeUploadForm() {
  uploadOverlay.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);
  document.removeEventListener('keydown', onDocumentKeydown);
  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  resetPreview();
}

const onUploadInputChange = () => {
  const file = uploadInput.files[0];

  if (file) {
    showPreview(file);
  }

  openUploadForm();
};

const onUploadCancelClick = () => {
  closeUploadForm();
};

const onFieldKeydown = (evt) => {
  if (isEscapeKey(evt) && !document.querySelector(MESSAGE_SELECTOR)) {
    evt.stopPropagation();
  }
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate(validatedInputs)) {
    return;
  }

  submitButton.disabled = true;

  sendPhoto(new FormData(uploadForm))
    .then(() => {
      closeUploadForm();
      showMessage('#success');
    })
    .catch(() => {
      showMessage('#error');
    })
    .finally(() => {
      submitButton.disabled = false;
    });
};

uploadInput.addEventListener('change', onUploadInputChange);
uploadCancel.addEventListener('click', onUploadCancelClick);
hashtagsInput.addEventListener('keydown', onFieldKeydown);
descriptionInput.addEventListener('keydown', onFieldKeydown);
uploadForm.addEventListener('submit', onFormSubmit);
