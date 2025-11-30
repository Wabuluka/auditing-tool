import type { LabelHTMLAttributes } from "react";
import { forwardRef } from "react";
import { cn } from "../../lib/utils";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-xs font-medium text-gray-700", className)}
      {...props}
    />
  )
);

Label.displayName = "Label";
