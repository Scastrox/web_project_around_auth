/* auth.js reúne las peticiones de registro y autorización.
usa un servidor distinto al de api.js: este solo gestiona usuarios y tokens,
mientras que tarjetas y perfil siguen en around-api */
const BASE_URL = 'https://se-register-api.en.tripleten-services.com/v1';

// igual que en api.js: si la respuesta es correcta devolvemos el JSON, si no, rechazamos la promesa
function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
}

// crea un usuario nuevo; el servidor responde { data: { _id, email } }
export function register(email, password) {
  return fetch(`${BASE_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

// inicia sesión; si los datos son correctos, el servidor responde { token }
export function authorize(email, password) {
  return fetch(`${BASE_URL}/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

/* comprueba que un token guardado sigue siendo válido; responde { data: { _id, email } }.
el token va en el encabezado Authorization con el prefijo "Bearer " */
export function checkToken(token) {
  return fetch(`${BASE_URL}/users/me`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
}
