import { isEscapeKey } from './utils.js';

const showMessage = (templateSelector) => {
  const template = document.querySelector(templateSelector);
  const message = template.content.querySelector('section').cloneNode(true);
  const messageInner = message.querySelector('div');
  const button = message.querySelector('button');

  document.body.append(message);

  function close() {
    message.remove();
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('click', onClick);
  }

  function onKeydown(evt) {
    if (isEscapeKey(evt)) {
      close();
    }
  }

  function onClick(evt) {
    if (!messageInner.contains(evt.target)) {
      close();
    }
  }

  button.addEventListener('click', close);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('click', onClick);
};

export { showMessage };
