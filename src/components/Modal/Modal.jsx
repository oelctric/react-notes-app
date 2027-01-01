import "./Modal.css";
import { useModalClose } from "../../hooks/useModalClose";

// The wrapper every popup uses: overlay, dialog container and close button.
function Modal({
  name,
  theme = "light",
  isOpen,
  onClose,
  onEscape,
  closeLabel = "Close",
  className = "",
  style,
  ariaLabel,
  ariaLabelledBy,
  children,
}) {
  useModalClose(isOpen, onClose, onEscape);

  if (!isOpen) return null;

  return (
    <div className={`modal modal_type_${name} modal_theme_${theme}`}>
      <div
        className={`modal__container ${className}`}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
      >
        {children}
        <button
          className="modal__close"
          type="button"
          aria-label={closeLabel}
          title={closeLabel}
          onClick={onClose}
        />
      </div>
    </div>
  );
}

export default Modal;
