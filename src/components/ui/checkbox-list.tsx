import { Checkbox } from "./checkbox";
import { Input } from "./input";

interface CheckboxListProps {
  items: string[];
  checked: string[];
  onCheckedChange: (item: string, checked: boolean) => void;
  customValue?: string;
  onCustomChange?: (value: string) => void;
  customPlaceholder?: string;
  hasOther?: boolean;
  otherLabel?: string;
  specialItem?: string;
}

const handleCheckedChange = (item: string, onChange: (item: string, checked: boolean) => void) => (checked: boolean | "indeterminate") => {
  if (typeof checked === "boolean") {
    onChange(item, checked);
  }
};

export const CheckboxList: React.FC<CheckboxListProps> = ({
  items,
  checked,
  onCheckedChange,
  customValue = "",
  onCustomChange,
  customPlaceholder = "Enter custom...",
  hasOther = false,
  otherLabel = "Other",
  specialItem
}) => {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index}>
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={checked.includes(item)}
              onCheckedChange={handleCheckedChange(item, onCheckedChange)}
            />
            <label className="text-sm">{item}</label>
          </div>
          {specialItem && item === specialItem && checked.includes(item) && (
            <div className="mt-2 ml-6">
              <Input
                placeholder={customPlaceholder}
                value={customValue}
                onChange={(e) => onCustomChange?.(e.target.value)}
                className="w-full"
              />
            </div>
          )}
        </div>
      ))}
      {hasOther && (
        <div>
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={checked.includes(otherLabel)}
              onCheckedChange={handleCheckedChange(otherLabel, onCheckedChange)}
            />
            <label className="text-sm">{otherLabel}</label>
          </div>
          {checked.includes(otherLabel) && (
            <div className="mt-2 ml-6">
              <Input
                placeholder={customPlaceholder}
                value={customValue}
                onChange={(e) => onCustomChange?.(e.target.value)}
                className="w-full"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};