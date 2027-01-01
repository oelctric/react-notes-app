// Every form submits through here: no page reload, and validation is our own.
function Form({ onSubmit, children, ...props }) {
  function handleSubmit(evt) {
    evt.preventDefault();
    onSubmit();
  }

  return (
    <form {...props} onSubmit={handleSubmit} noValidate>
      {children}
    </form>
  );
}

export default Form;
