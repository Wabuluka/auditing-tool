import { type ReactNode } from "react";

interface SubSectionProps {
  number: string;
  title: string;
  children: ReactNode;
}

export const SubSection = ({ number, title, children }: SubSectionProps) => {
  return (
    <div className="px-4">
      <h3 className="text-lg font-medium text-heading-secondary mb-4">
        <span className="text-primary font-semibold">{number}</span> {title}
      </h3>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};