import { addScaleListeners, removeScaleListeners, resetScale } from './scale.js';
import { addEffectsListeners, removeEffectsListeners, resetEffects } from './effects.js';
import { sendPhoto } from './api.js';
import { showMessage } from './message.js';
import { isEscapeKey } from './utils.js';

const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const HASHTAGS_MAX_COUNT = 5;
const HASHTAG_MAX_LENGTH = 20;
const COMMENT_MAX_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]+$/i;
const MESSAGE_SELECTOR = '.success, .error';
const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';

const uploadFormElement = document.querySelector('.img-upload__form');
const uploadInputElement = uploadFormElement.querySelector('.img-upload__input');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const uploadCancelElement = uploadFormElement.querySelector('.img-upload__cancel');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');
const previewImageElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectPreviewElements = uploadFormElement.querySelectorAll('.effects__preview');

const getHashtags = () => {
  const value = hashtagsInputElement.value.trim();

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

const isCommentValid = () => descriptionInputElement.value.length <= COMMENT_MAX_LENGTH;

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error',
});

const validatedInputElements = [hashtagsInputElement, descriptionInputElement];

pristine.addValidator(
  hashtagsInputElement,
  areHashtagsValid,
  'Хэш-тег начинается с #, состоит из букв и цифр и не длиннее 20 символов'
);

pristine.addValidator(
  hashtagsInputElement,
  areHashtagsUnique,
  'Хэш-теги не должны повторяться'
);

pristine.addValidator(
  hashtagsInputElement,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хэш-тегов'
);

pristine.addValidator(
  descriptionInputElement,
  isCommentValid,
  'Комментарий не может быть длиннее 140 символов'
);

const showPreview = (file) => {
  const previewUrl = URL.createObjectURL(file);
  previewImageElement.src = previewUrl;

  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const resetPreview = () => {
  previewImageElement.src = DEFAULT_PREVIEW_SRC;

  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

const onDocumentKeydown = (evt) => {
  if (!isEscapeKey(evt)) {
    return;
  }

  if (uploadOverlayElement.classList.contains(HIDDEN_CLASS)) {
    return;
  }

  if (document.querySelector(MESSAGE_SELECTOR)) {
    return;
  }

  closeUploadForm();
};

const onUploadInputChange = () => {
  const file = uploadInputElement.files[0];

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

  if (!pristine.validate(validatedInputElements)) {
    return;
  }

  submitButtonElement.disabled = true;

  sendPhoto(new FormData(uploadFormElement))
    .then(() => {
      closeUploadForm();
      showMessage('#success');
    })
    .catch(() => {
      showMessage('#error');
    })
    .finally(() => {
      submitButtonElement.disabled = false;
    });
};

const addUploadFormListeners = () => {
  uploadCancelElement.addEventListener('click', onUploadCancelClick);
  hashtagsInputElement.addEventListener('keydown', onFieldKeydown);
  descriptionInputElement.addEventListener('keydown', onFieldKeydown);
  uploadFormElement.addEventListener('submit', onFormSubmit);
  addScaleListeners();
  addEffectsListeners();
};

const removeUploadFormListeners = () => {
  uploadCancelElement.removeEventListener('click', onUploadCancelClick);
  hashtagsInputElement.removeEventListener('keydown', onFieldKeydown);
  descriptionInputElement.removeEventListener('keydown', onFieldKeydown);
  uploadFormElement.removeEventListener('submit', onFormSubmit);
  removeScaleListeners();
  removeEffectsListeners();
};

function openUploadForm() {
  resetScale();
  resetEffects();
  uploadOverlayElement.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);
  document.addEventListener('keydown', onDocumentKeydown);
  addUploadFormListeners();
}

function closeUploadForm() {
  uploadOverlayElement.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);
  removeUploadFormListeners();
  document.removeEventListener('keydown', onDocumentKeydown);
  uploadFormElement.reset();
  uploadInputElement.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  resetPreview();
}

uploadInputElement.addEventListener('change', onUploadInputChange);
