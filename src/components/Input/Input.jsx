import "./Input.css";

// A form field with its validation message underneath.
function Input({ error, ...props }) {
  return (
    <label className="input">
      <input className={`input__field${error ? " input__field_invalid" : ""}`} {...props} />
      <span className="input__error">{error}</span>
    </label>
  );
}

export default Input;
