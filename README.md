# Around The U.S. — Registro y autorización

Aplicación web de una sola página (SPA) construida con React, donde los usuarios comparten fotografías de lugares de Estados Unidos. Este proyecto amplía la versión anterior de **Around The U.S.** con **registro e inicio de sesión de usuarios**: toda la funcionalidad principal queda protegida y solo es accesible después de autenticarse.

Proyecto del Sprint 18 del programa de Desarrollo Web de TripleTen.

## Funcionalidad

### Autenticación

- **Registro** (`/signup`): el usuario crea una cuenta con su correo electrónico y una contraseña. Una ventana modal (`InfoTooltip`) le informa si el registro fue exitoso o si ocurrió un error.
- **Inicio de sesión** (`/signin`): al autenticarse, el servidor devuelve un token JWT que se guarda en `localStorage`, y el usuario es redirigido a la página principal.
- **Sesión persistente**: al abrir la aplicación se comprueba si existe un token guardado y se valida con el servidor; si es válido, el usuario entra directamente sin volver a iniciar sesión.
- **Ruta protegida**: la página principal (`/`) solo es accesible con la sesión iniciada. Cualquier usuario no autorizado es redirigido a `/signin`, sin importar la ruta desde la que acceda.
- **Cierre de sesión**: elimina el token y devuelve al usuario a `/signin`.
- **Encabezado dinámico**: muestra un enlace a la otra página de autenticación, o bien el correo del usuario y el botón "Cerrar sesión" cuando hay una sesión activa. En móvil, estos datos se agrupan en un menú desplegable.

### Funcionalidad principal

- Ver las tarjetas de lugares y la información del perfil.
- Editar el nombre, la descripción y la foto de perfil.
- Agregar nuevas tarjetas.
- Dar y quitar "me gusta".
- Eliminar las tarjetas propias, con ventana de confirmación.
- Ampliar las imágenes en una ventana emergente.
- Las ventanas emergentes se cierran con el botón ✕, con la tecla Escape o al hacer clic fuera de ellas.

### Diseño adaptable

La interfaz sigue el diseño de Figma del proyecto y se adapta desde pantallas móviles de 320 px hasta escritorio de 1280 px.

## Tecnologías y técnicas

- **React 19**: componentes funcionales y hooks (`useState`, `useEffect`, `useContext`, `useRef`), componentes controlados para los formularios y elevación del estado al componente `App`.
- **Context API**: `CurrentUserContext` comparte los datos del usuario y los controladores de los formularios sin pasarlos por varios niveles de props.
- **React Router 7**: `Routes`, `Route`, `Navigate`, `useNavigate` y `useLocation`, más un componente `ProtectedRoute` que protege la ruta principal.
- **Autenticación con JWT**: el token se envía en el encabezado `Authorization: Bearer <token>` y se almacena en `localStorage`.
- **Fetch API y promesas**: las peticiones se organizan en dos módulos:
  - `utils/api.js`: tarjetas y perfil (API de Around).
  - `utils/auth.js`: registro, inicio de sesión y validación del token (API de autenticación de TripleTen).
- **CSS con metodología BEM**: un archivo por bloque en `src/blocks`, Flexbox, media queries para el diseño adaptable y fuentes Inter cargadas con `@font-face`.
- **Vite**: servidor de desarrollo y empaquetado para producción.
- **ESLint**: análisis estático del código.

## Estructura del proyecto

```
src/
├── blocks/        # estilos por bloque (BEM)
├── components/    # componentes de React (App, Header, Main, Login, Register, ProtectedRoute, InfoTooltip…)
├── contexts/      # CurrentUserContext
├── images/        # íconos y logotipo
├── utils/         # api.js y auth.js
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

# generar la versión de producción en la carpeta dist
npm run build
```

## Repositorio

[github.com/Scastrox/web_project_around_auth](https://github.com/Scastrox/web_project_around_auth)

## Autor

Sergio Castro
