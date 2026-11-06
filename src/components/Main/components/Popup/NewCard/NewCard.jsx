import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../../contexts/CurrentUserContext.js';

export default function NewCard() {
  const { handleAddPlaceSubmit } = useContext(CurrentUserContext);

  const [name, setName] = useState('');
  const [link, setLink] = useState('');

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleLinkChange(event) {
    setLink(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleAddPlaceSubmit({ name, link });
  }

  return (
    <form
      className="popup__form popup__add-form"
      name="add-form"
      id="add-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <fieldset className="popup__form-fieldset">
        <input
          className="popup__form-field-input popup__add-form-field-title"
          id="title-add-card"
          name="name"
          placeholder="Título"
          type="text"
          minLength="2"
          maxLength="30"
          required
          value={name}
          onChange={handleNameChange}
        />
        <span className="popup__form-field-error title-add-card-error"></span>

        <input
          className="popup__form-field-input popup__add-form-field-image"
          id="link-add-card"
          name="link"
          placeholder="Enlace a la imagen"
          type="url"
          required
          value={link}
          onChange={handleLinkChange}
        />
        <span className="popup__form-field-error link-add-card-error"></span>

        <button className="popup__form-button popup__add-form-create-button" type="submit">
          Crear
        </button>
      </fieldset>
    </form>
  );
}
