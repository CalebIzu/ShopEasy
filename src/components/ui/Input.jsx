import { useId } from "react";

export default function Input({ label, error, ...rest }) {
  // Generate a unique ID for the input
  const id = useId();

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />

      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}