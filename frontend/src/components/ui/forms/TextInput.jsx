function TextInput({
  icon,
  id,
  label = "",
  type = "text",
  placeholder = "",
  value,
  onChange,
  autoComplete,
  required = false,
}) {
  return (
    <fieldset className="fieldset gap-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-200">
        {label}
      </label>
      <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-white/10 bg-[#0b1220] px-3.5 text-slate-400 transition focus-within:border-blue-400/60 focus-within:ring-2 focus-within:ring-blue-400/15">
        {icon ? <span className="shrink-0 text-slate-500">{icon}</span> : null}
        <input
          type={type}
          id={id}
          className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
        />
      </label>
    </fieldset>
  );
}

export default TextInput;
