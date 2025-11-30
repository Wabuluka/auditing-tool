import { type ReactNode } from "react";

interface FormSectionProps {
  number?: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export const FormSection = ({ number, title, description, children }: FormSectionProps) => {
  return (
    <section className="mb-8 rounded-lg bg-card p-4 shadow-sm">
      <div className="mb-6 pb-4">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          {number && <span className="text-gray-900 mr-2">{number}.</span>}
          {title}
        </h2>
        {description && (
          <p className="text-sm text-gray-700 leading-relaxed mt-3">
            {description}
          </p>
        )}
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </section>
  );
};