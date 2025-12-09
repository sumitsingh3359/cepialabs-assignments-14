import React from 'react';

// Define props for the GenericInput component
interface GenericInputProps<T extends string | number> {
  id: string;
  label: string;
  value: T;
  onChange: (value: T) => void;
  type?: React.HTMLInputTypeAttribute;
  error?: string;
  placeholder?: string;
}

// GenericInput component for type-safe input fields
function GenericInput<T extends string | number>({
  id,
  label,
  value,
  onChange,
  type = 'text',
  error,
  placeholder,
}: GenericInputProps<T>) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Cast the value to type T, assuming it's either string or number
    // Further validation or parsing can be added here if needed for more complex types
    onChange(event.target.value as T);
  };

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}:</label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className={error ? 'input-error' : ''}
      />
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default GenericInput;
