import { type ReactNode } from "react";

interface NestedSectionProps {
  number: string;
  title: string;
  children: ReactNode;
}

export const NestedSection = ({ number, title, children }: NestedSectionProps) => {
  return (
    <div className="space-y-3">
      <h4 className="text-base font-semibold text-heading-primary">
        <span className="text-primary">{number}</span> {title}
      </h4>
      <div className="space-y-3 pl-4">
        {children}
      </div>
    </div>
  );
};