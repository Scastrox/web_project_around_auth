import Popup from '../Main/components/Popup/Popup.jsx';
import successIcon from '../../images/success-icon.svg';
import failIcon from '../../images/fail-icon.svg';

/* InfoTooltip reutiliza Popup, que ya cierra con Escape, con clic en el fondo y con el botón X.
como no le pasamos title, Popup usa su contenedor sin fondo blanco (popup__image),
y la caja blanca la dibuja popup__tooltip */
export default function InfoTooltip(props) {
  // isSuccess decide qué ícono y qué mensaje se muestran
  const { isSuccess, onClose } = props;

  const icon = isSuccess ? successIcon : failIcon;
  const message = isSuccess
    ? '¡Correcto! Ya estás registrado.'
    : 'Uy, algo salió mal. Por favor, inténtalo de nuevo.';

  return (
    <Popup onClose={onClose}>
      <div className="popup__tooltip">
        <img
          className="popup__tooltip-icon"
          src={icon}
          alt={isSuccess ? 'Registro exitoso' : 'Error'}
        />
        <p className="popup__tooltip-text">{message}</p>
      </div>
    </Popup>
  );
}
