const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, delay) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

export { isEscapeKey, debounce };
