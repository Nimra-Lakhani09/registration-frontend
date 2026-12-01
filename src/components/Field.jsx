// A labelled input (or textarea / select) with an error message
export default function Field({ label, name, error, as: Tag = 'input', children, wide, ...props }) {
  return (
    <div className={`field${wide ? ' wide' : ''}${error ? ' invalid' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      >
        {children}
      </Tag>
      {error && <small id={`${name}-error`} className="error">{error}</small>}
    </div>
  );
}
