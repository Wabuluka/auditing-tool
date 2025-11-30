import { type UseFormRegister, type FieldValues, type Path } from 'react-hook-form';

interface CheckboxFieldProps<T extends FieldValues = FieldValues> {
  label: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  helpText?: string;
}

export function CheckboxField<T extends FieldValues = FieldValues>({ 
  label, 
  name, 
  register, 
  helpText 
}: CheckboxFieldProps<T>) {
  return (
    <div className="form-control bg-[#f8f9fa] border border-[#dee2e6] rounded-lg p-4">
      <label className="label cursor-pointer justify-start gap-4">
        <input type="checkbox" className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-1" {...register(name)} />
        <span className="label-text font-medium">{label}</span>
      </label>
      {helpText && (
        <label className="label pt-0">
          <span className="label-text-alt text-base-content/60">{helpText}</span>
        </label>
      )}
    </div>
  );
}