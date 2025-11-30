import { type ReactNode } from "react";

interface ContentBlockProps {
  heading?: string;
  children: ReactNode;
}

export const ContentBlock = ({ heading, children }: ContentBlockProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 min-h-[200px]">
      {heading && (
        <h4 className="text-lg font-bold text-gray-900 mb-4">
          {heading}
        </h4>
      )}
      <div className="text-base text-gray-700 leading-relaxed">
        {children}
      </div>
    </div>
  );
};