import { type UseFormRegister, type FieldError, type FieldValues, type Path } from 'react-hook-form';

interface TextAreaProps<T extends FieldValues = FieldValues> {
  label: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  helpText?: string;
}

export function TextArea<T extends FieldValues = FieldValues>({
  label,
  name,
  register,
  error,
  placeholder,
  required = false,
  rows = 4,
  helpText,
}: TextAreaProps<T>) {
  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text font-medium">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </span>
      </label>
      <textarea
        placeholder={placeholder}
        rows={rows}
        style={{ backgroundColor: 'white' }}
        className={`textarea w-full border border-gray-300 bg-white ${
          error ? 'textarea-error border-error' : ''
        }`}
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