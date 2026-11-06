import { useContext } from 'react';
import ImagePopup from '../Popup/ImagePopup/ImagePopup.jsx';
import RemoveCard from '../Popup/RemoveCard/RemoveCard.jsx';
import CurrentUserContext from '../../../../contexts/CurrentUserContext.js';

export default function Card(props) {
  const { card, onOpenPopup, onCardLike, onCardDelete } = props;
  const { name, link, isLiked, owner } = card;
  const { currentUser } = useContext(CurrentUserContext);

  // esta API envía owner como string (el _id); si llegara como objeto, usamos owner._id
  const isOwn = (owner?._id ?? owner) === currentUser._id;

  function handleLikeClick() {
    onCardLike(card);
  }

  function handleDeleteClick() {
    onCardDelete(card);
  }

  // sin title, para que Popup renderice el diseño de imagen
  const imageComponent = { children: <ImagePopup card={card} /> };
  const removeCardComponent = {
    title: '¿Estás seguro?',
    children: <RemoveCard onConfirm={handleDeleteClick} />,
  };

  const cardLikeButtonClassName = `gallery__card-like ${isLiked ? 'gallery__card-like_active' : ''}`;

  return (
    <div className="gallery__card">
      <img
        className="gallery__card-image"
        src={link}
        alt={name}
        onClick={() => onOpenPopup(imageComponent)}
      />
      {isOwn && (
        <button
          aria-label="Eliminar tarjeta"
          className="gallery__card-delete"
          type="button"
          onClick={() => onOpenPopup(removeCardComponent)}
        />
      )}
      <div className="gallery__card-info">
        <h2 className="gallery__card-title">{name}</h2>
        <button
          aria-label="Me gusta"
          className={cardLikeButtonClassName}
          type="button"
          onClick={handleLikeClick}
        />
      </div>
    </div>
  );
}
