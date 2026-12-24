const SERVER_ADDRESS = 'https://32.javascript.htmlacademy.pro/kekstagram';
const DATA_ROUTE = '/data';
const SEND_ROUTE = '/';

const getPhotos = () => fetch(`${SERVER_ADDRESS}${DATA_ROUTE}`)
  .then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось загрузить фотографии');
    }

    return response.json();
  });

const sendPhoto = (formData) => fetch(`${SERVER_ADDRESS}${SEND_ROUTE}`, {
  method: 'POST',
  body: formData,
})
  .then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось отправить фотографию');
    }

    return response;
  });

export { getPhotos, sendPhoto };
