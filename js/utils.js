const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, delay) => {
  let timeoutId;

  return (...callbackArguments) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...callbackArguments), delay);
  };
};

export { isEscapeKey, debounce };
