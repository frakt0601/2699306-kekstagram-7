function showMessage(templateId) {
  const template = document.querySelector(templateId);
  const message = template.content.querySelector('section').cloneNode(true);
  const inner = message.querySelector('div');
  const button = message.querySelector('button');

  document.body.append(message);

  function close() {
    message.remove();
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('click', onClick);
  }

  function onKeydown(evt) {
    if (evt.key === 'Escape') {
      close();
    }
  }

  function onClick(evt) {
    if (!inner.contains(evt.target)) {
      close();
    }
  }

  button.addEventListener('click', close);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('click', onClick);
}

export { showMessage };
