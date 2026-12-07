import { useId, useState, type HTMLInputTypeAttribute } from 'react';

export function FormField({
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  required = false,
  name,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  required?: boolean;
  name?: string;
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div className="native-field">
      <label htmlFor={id}>{label}</label>
      <div className="native-field-input">
        <input
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          type={type === 'password' && visible ? 'text' : type}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {type === 'password' && (
          <button
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            aria-pressed={visible}
            onClick={() => setVisible((value) => !value)}
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-rose-200">
          {error}
        </p>
      )}
    </div>
  );
}
