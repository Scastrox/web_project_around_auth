import { useState } from 'react';

/* validación de formularios con la API nativa del navegador, igual que en el sprint 9:
las reglas viven en el propio input (required, type="email", minLength, maxLength...)
y el navegador decide si el valor es válido y qué mensaje de error mostrar (validationMessage).
cada formulario llama a este hook y obtiene su propio estado de validación */
export default function useFormValidation(initialIsValid = false) {
  // mensajes de error guardados por el name de cada input, por ejemplo { email: '...', password: '' }
  const [errors, setErrors] = useState({});
  // true cuando todos los campos del formulario son válidos; controla si el botón está activo
  const [isValid, setIsValid] = useState(initialIsValid);

  function validateInput(evt) {
    const input = evt.target;
    // validationMessage está vacío si el campo es válido, así que también borra el error anterior
    setErrors((prevErrors) => ({ ...prevErrors, [input.name]: input.validationMessage }));
    // input.form es el formulario al que pertenece el campo; checkValidity revisa todos sus campos
    setIsValid(input.form.checkValidity());
  }

  return { errors, isValid, validateInput };
}
