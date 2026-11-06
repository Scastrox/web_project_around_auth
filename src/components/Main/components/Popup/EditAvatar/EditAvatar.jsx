import { useContext, useRef } from 'react';
import CurrentUserContext from '../../../../../contexts/CurrentUserContext.js';

export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    handleUpdateAvatar({
      avatar: avatarRef.current.value,
    });
  }

  return (
    <form
      className="popup__form"
      name="avatar-form"
      id="avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <fieldset className="popup__form-fieldset">
        <input
          className="popup__form-field-input"
          id="avatar-input"
          name="avatar"
          placeholder="Enlace a la nueva foto de perfil"
          type="url"
          required
          ref={avatarRef}
        />
        <span className="popup__form-field-error avatar-input-error"></span>

        <button className="popup__form-button popup__form-save-button" type="submit">
          Guardar
        </button>
      </fieldset>
    </form>
  );
}
