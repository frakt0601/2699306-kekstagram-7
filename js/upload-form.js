import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendPhoto } from './api.js';
import { showMessage } from './message.js';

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

function getHashtags() {
  const value = hashtagsInput.value.trim();

  if (value === '') {
    return [];
  }

  return value.split(' ').filter((hashtag) => hashtag !== '');
}

function areHashtagsValid() {
  return getHashtags().every((hashtag) => hashtag.length <= HASHTAG_MAX_LENGTH && HASHTAG_PATTERN.test(hashtag));
}

function areHashtagsUnique() {
  const hashtags = getHashtags().map((hashtag) => hashtag.toLowerCase());

  for (let firstIndex = 0; firstIndex < hashtags.length; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < hashtags.length; secondIndex++) {
      if (hashtags[firstIndex] === hashtags[secondIndex]) {
        return false;
      }
    }
  }

  return true;
}

function isHashtagsCountValid() {
  return getHashtags().length <= HASHTAGS_MAX_COUNT;
}

function isCommentValid() {
  return descriptionInput.value.length <= COMMENT_MAX_LENGTH;
}

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error',
});

const validationFields = [hashtagsInput, descriptionInput];
pristine.fields = pristine.fields.filter((field) => validationFields.includes(field.input));

pristine.addValidator(
  hashtagsInput,
  areHashtagsValid,
  'Хэш-тег начинается с #, состоит из букв и цифр и не длиннее 20 символов',
  3
);

pristine.addValidator(
  hashtagsInput,
  areHashtagsUnique,
  'Хэш-теги не должны повторяться',
  2
);

pristine.addValidator(
  hashtagsInput,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хэш-тегов',
  1
);

pristine.addValidator(
  descriptionInput,
  isCommentValid,
  'Комментарий не может быть длиннее 140 символов'
);

function showPreview(file) {
  const previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });
}

function resetPreview() {
  previewImage.src = DEFAULT_PREVIEW_SRC;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
}

function openUploadForm() {
  resetScale();
  resetEffects();
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeUploadForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  resetPreview();
}

function stopEscapePropagation(evt) {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
}

uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];

  if (file) {
    showPreview(file);
  }

  openUploadForm();
});

uploadCancel.addEventListener('click', () => {
  closeUploadForm();
});

hashtagsInput.addEventListener('keydown', stopEscapePropagation);
descriptionInput.addEventListener('keydown', stopEscapePropagation);

document.addEventListener('keydown', (evt) => {
  if (evt.key !== 'Escape') {
    return;
  }

  if (uploadOverlay.classList.contains('hidden')) {
    return;
  }

  if (document.querySelector('.success') || document.querySelector('.error')) {
    return;
  }

  closeUploadForm();
});

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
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
});
