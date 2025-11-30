import { type UseFormRegister, type FieldError, type FieldValues, type Path } from 'react-hook-form';

interface TextFieldProps<T extends FieldValues = FieldValues> {
  label: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
  type?: 'text' | 'email' | 'date' | 'number';
  helpText?: string;
}

export function TextField<T extends FieldValues = FieldValues>({
  label,
  name,
  register,
  error,
  placeholder,
  required = false,
  type = 'text',
  helpText,
}: TextFieldProps<T>) {
  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text font-medium">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </span>
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className={`input input-bordered w-full ${error ? 'input-error' : ''}`}
        {...register(name, { required: required ? `${label} is required` : false })}
      />
      {helpText && (
        <label className="label">
          <span className="label-text-alt text-base-content/60">{helpText}</span>
        </label>
      )}
      {error && (
        <label className="label">
          <span className="label-text-alt text-error">{error.message}</span>
        </label>
      )}
    </div>
  );
}