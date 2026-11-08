# Around The U.S. — Registro y autorización

Aplicación web de una sola página (SPA) construida con React, donde los usuarios comparten fotografías de lugares de Estados Unidos. Este proyecto amplía la versión anterior de **Around The U.S.** con **registro e inicio de sesión de usuarios**: toda la funcionalidad principal queda protegida y solo es accesible después de autenticarse.

Proyecto del Sprint 18 del programa de Desarrollo Web de TripleTen.

## Funcionalidad

### Autenticación

- **Registro** (`/signup`): el usuario crea una cuenta con su correo electrónico y una contraseña. Una ventana modal (`InfoTooltip`) le informa si el registro fue exitoso o si ocurrió un error.
- **Inicio de sesión** (`/signin`): al autenticarse, el usuario es redirigido a la página principal. Si los datos son incorrectos, el `InfoTooltip` muestra el error.
- **Sesión persistente**: al volver a abrir la aplicación, el usuario entra directamente sin iniciar sesión de nuevo mientras su sesión siga siendo válida.
- **Ruta protegida**: la página principal (`/`) solo es accesible con la sesión iniciada. Cualquier usuario no autorizado es redirigido a `/signin`, sin importar la ruta desde la que acceda.
- **Cierre de sesión**: termina la sesión y devuelve al usuario a `/signin`.
- **Encabezado dinámico**: muestra un enlace a la otra página de autenticación o, con la sesión iniciada, el correo del usuario y el botón "Cerrar sesión". En móvil, estos datos se agrupan en un menú desplegable (☰).

### Funcionalidad principal

- Ver las tarjetas de lugares y la información del perfil.
- Editar el nombre, la descripción y la foto de perfil.
- Agregar nuevas tarjetas.
- Dar y quitar "me gusta".
- Eliminar las tarjetas propias, con ventana de confirmación.
- Ampliar las imágenes en una ventana emergente.
- Las ventanas emergentes se cierran con el botón ✕, con la tecla Escape o al hacer clic fuera de ellas.

### Validación de formularios

Los cinco formularios (inicio de sesión, registro, editar perfil, cambiar foto de perfil y nueva tarjeta) se validan mientras el usuario escribe:

- Cada campo inválido muestra un mensaje de error debajo y se marca en rojo.
- El botón de envío permanece deshabilitado hasta que todos los campos son válidos, de modo que no se pueden enviar datos incompletos o incorrectos.

### Diseño adaptable

La interfaz sigue el diseño de Figma del proyecto y se adapta desde pantallas móviles de 320 px hasta escritorio de 1280 px.

## Cómo funciona

### Flujo de autenticación

La autenticación usa un **token JWT** que emite el servidor de TripleTen:

1. **Registro**: `Register` envía el correo y la contraseña a `App`, que llama a `auth.register()`. Según la respuesta, `App` abre el `InfoTooltip` de éxito o de error; tras un registro exitoso, al cerrar la ventana el usuario pasa a `/signin`.
2. **Inicio de sesión**: `App` llama a `auth.authorize()`. Si el servidor devuelve un token, este se guarda en `localStorage` con la clave `jwt`, el estado `isLoggedIn` pasa a `true` y el usuario es redirigido a `/`.
3. **Recuperar la sesión**: al montarse, `App` busca un token en `localStorage` y lo valida con `auth.checkToken()`, que lo envía en el encabezado `Authorization: Bearer <token>`. Si es válido, se restauran la sesión y el correo del usuario; si no, el token se elimina.
4. **Esperar la validación**: mientras llega la respuesta del paso anterior (`isCheckingToken`), `App` no dibuja las rutas. Así se evita que `ProtectedRoute` expulse a `/signin` a un usuario que sí tiene una sesión válida.
5. **Cierre de sesión**: `App` borra el token de `localStorage`, reinicia el estado y redirige a `/signin`.

### Rutas

`App` define las rutas con React Router:

| Ruta | Componente | Acceso |
|---|---|---|
| `/` | `Main`, envuelto en `ProtectedRoute` | Solo con sesión iniciada |
| `/signin` | `Login` | Público |
| `/signup` | `Register` | Público |
| `*` (cualquier otra) | Redirección | A `/` con sesión, a `/signin` sin ella |

`ProtectedRoute` muestra su contenido si `isLoggedIn` es `true` y, si no, redirige con `<Navigate replace />`. La opción `replace` evita que el botón "atrás" del navegador devuelva al usuario a la ruta protegida.

### Estado y peticiones

- **`App` es el único componente que habla con las APIs.** `Login`, `Register` y las ventanas emergentes solo recogen los datos y llaman a los controladores que reciben (`onLogin`, `onRegister`, `handleUpdateUser`…).
- Se usan **dos servidores distintos**: `utils/auth.js` se comunica con la API de autenticación (registro, inicio de sesión y validación del token), y `utils/api.js` con la API de Around (tarjetas y perfil).
- `CurrentUserContext` comparte el usuario actual y los controladores de los formularios con los componentes anidados, sin pasarlos por varios niveles de props.
- Las tarjetas y los datos del perfil se cargan una sola vez, al montar `App`.

### Validación de formularios

La validación usa la **API de validación nativa del navegador**. Las reglas se declaran como atributos de cada campo (`required`, `type="email"`, `type="url"`, `minLength`, `maxLength`), y el hook personalizado `useFormValidation` (`utils/useFormValidation.js`):

- En cada cambio de un campo, guarda su `validationMessage`, el mensaje que genera el navegador en su idioma.
- Comprueba con `form.checkValidity()` si el formulario completo es válido, y con eso habilita o deshabilita el botón.

Cada formulario llama al hook y obtiene su propio estado (`errors`, `isValid`, `validateInput`). El formulario de editar perfil empieza como válido porque sus campos ya vienen rellenos con los datos actuales del usuario.

## Tecnologías y técnicas

- **React 19**: componentes funcionales, hooks (`useState`, `useEffect`, `useContext`, `useRef`) y un hook personalizado; componentes controlados para los formularios y elevación del estado al componente `App`.
- **Context API**: `CurrentUserContext`.
- **React Router 7**: `Routes`, `Route`, `Navigate`, `useNavigate` y `useLocation`, más el componente `ProtectedRoute`.
- **Autenticación con JWT** almacenado en `localStorage`.
- **Fetch API y promesas** para las peticiones a las dos APIs.
- **Validación nativa de formularios** (Constraint Validation API).
- **CSS con metodología BEM**: un archivo por bloque en `src/blocks`, Flexbox, Grid, media queries para el diseño adaptable y fuentes Inter cargadas con `@font-face`.
- **Vite**: servidor de desarrollo y empaquetado para producción.
- **ESLint**: análisis estático del código.

## Estructura del proyecto

```
src/
├── blocks/        # estilos por bloque (BEM)
├── components/    # componentes de React (App, Header, Main, Login, Register, ProtectedRoute, InfoTooltip…)
├── contexts/      # CurrentUserContext
├── images/        # íconos y logotipo
├── utils/         # api.js, auth.js y el hook useFormValidation.js
├── vendor/        # normalize.css y fuentes
├── index.css
└── main.jsx       # punto de entrada
```

## Cómo ejecutar el proyecto

Requisitos: [Node.js](https://nodejs.org/) y npm.

```bash
# instalar las dependencias
npm install

# iniciar el servidor de desarrollo en http://localhost:3000
npm run dev

# revisar el código con ESLint
npm run lint

# generar la versión de producción en la carpeta dist
npm run build
```

## Mejoras a futuro

- **Backend propio unificado**: sustituir las dos APIs de TripleTen por un único servidor de Express que gestione usuarios, autenticación y tarjetas.
- **Token de la API fuera del código**: el token de la API de Around está escrito en `utils/api.js`; debería cargarse desde variables de entorno.
- **Indicadores de carga**: mostrar textos como "Guardando…" en los botones mientras se espera la respuesta del servidor.
- **Mensajes de error personalizados**: mensajes de validación propios en español, independientes del idioma del navegador.
- **Redirección de usuarios autenticados**: llevar a `/` a un usuario con sesión que visite `/signin` o `/signup`.
- **Pruebas automatizadas** de los componentes y del flujo de autenticación.
- **Publicación en GitHub Pages** y capturas de pantalla en este README.

## Cómo contribuir

1. Haz un *fork* del repositorio y clónalo en tu equipo.
2. Crea una rama para tu cambio: `git checkout -b feat/nombre-del-cambio`.
3. Instala las dependencias con `npm install` y comprueba que tu cambio funciona con `npm run dev`.
4. Antes de confirmar, ejecuta `npm run lint` y `npm run build` y asegúrate de que no hay errores.
5. Usa mensajes de commit descriptivos con un prefijo según el tipo de cambio, por ejemplo `feat:`, `fix:` o `refactor:`.
6. Respeta las convenciones del proyecto: componentes funcionales, nombres de funciones que empiezan con un verbo y estilos con BEM en el bloque correspondiente de `src/blocks`.
7. Abre un *pull request* describiendo qué cambia y por qué.

## Repositorio

[github.com/Scastrox/web_project_around_auth](https://github.com/Scastrox/web_project_around_auth)

## Autor

Sergio Castro
