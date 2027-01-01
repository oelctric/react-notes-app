import "./ModalWithForm.css";
import Modal from "../Modal/Modal";
import Form from "../Form/Form";

function ModalWithForm({
  title,
  name,
  isOpen,
  onClose,
  onSubmit,
  buttonText,
  isValid = true,
  isSubmitting = false,
  serverError = "",
  notice = "",
  footer,
  children,
}) {
  return (
    <Modal
      name={name}
      isOpen={isOpen}
      onClose={onClose}
      className="modal__content"
      ariaLabelledBy={`${name}-title`}
    >
      <h3 className="modal__title" id={`${name}-title`}>
        {title}
      </h3>
      {notice && <p className="modal__notice">{notice}</p>}
      <Form className="modal__form" name={name} onSubmit={onSubmit}>
        {children}
        {serverError && <p className="modal__server-error">{serverError}</p>}
        <button className="modal__submit" type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? "Please wait..." : buttonText}
        </button>
      </Form>
      {footer && <div className="modal__footer">{footer}</div>}
    </Modal>
  );
}

export default ModalWithForm;
