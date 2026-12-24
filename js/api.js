const SERV_ADD = 'https://32.javascript.htmlacademy.pro/kekstagram';

function getPhotos() {
  return fetch(`${SERV_ADD}/data`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не получилось загрузить фотографии');
      }

      return response.json();
    });
}

function sendPhoto(formData) {
  return fetch(`${SERV_ADD}/`, {
    method: 'POST',
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не получилось отправить фотографию');
      }

      return response;
    });
}

export { getPhotos, sendPhoto };
