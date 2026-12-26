import { isEscapeKey } from './utils.js';

const showMessage = (templateSelector) => {
  const templateElement = document.querySelector(templateSelector);
  const messageElement = templateElement.content.querySelector('section').cloneNode(true);
  const messageInnerElement = messageElement.querySelector('div');
  const buttonElement = messageElement.querySelector('button');

  document.body.append(messageElement);

  function close() {
    messageElement.remove();
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('click', onClick);
  }

  function onKeydown(evt) {
    if (isEscapeKey(evt)) {
      close();
    }
  }

  function onClick(evt) {
    if (!messageInnerElement.contains(evt.target)) {
      close();
    }
  }

  buttonElement.addEventListener('click', close);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('click', onClick);
};

export { showMessage };
