import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../../contexts/CurrentUserContext.js';

export default function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  const [name, setName] = useState(currentUser.name ?? '');
  const [description, setDescription] = useState(currentUser.about ?? '');

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleUpdateUser({ name, about: description });
  }

  return (
    <form
      className="popup__form"
      name="profile-form"
      id="profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <fieldset className="popup__form-fieldset">
        <input
          className="popup__form-field-input popup__form-field-name"
          id="name-input"
          name="name"
          placeholder="Nombre"
          type="text"
          minLength="2"
          maxLength="40"
          required
          value={name}
          onChange={handleNameChange}
        />
        <span className="popup__form-field-error name-input-error"></span>

        <input
          className="popup__form-field-input popup__form-field-description"
          id="description-input"
          name="description"
          placeholder="Acerca de mí"
          type="text"
          minLength="2"
          maxLength="200"
          required
          value={description}
          onChange={handleDescriptionChange}
        />
        <span className="popup__form-field-error description-input-error"></span>

        <button className="popup__form-button popup__form-save-button" type="submit">
          Guardar
        </button>
      </fieldset>
    </form>
  );
}
