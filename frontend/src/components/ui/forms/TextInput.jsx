function TextInput({
  icon,
  id,
  label = "",
  type = "text",
  placeholder = "",
  value = "",
  onChange = () => {},
}) {
  return (
    <fieldset className="fieldset">
      <label htmlFor={id} className="text-sm">
        {label}
      </label>
      <label className="input w-full">
        {icon ? icon : null}
        <input
          type={type}
          id={id}
          className="input input-md"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </label>
    </fieldset>
  );
}

export default TextInput;
