import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

interface YesNoSelectProps {
  onValueChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

export const YesNoSelect: React.FC<YesNoSelectProps> = ({
  onValueChange,
  className = "w-32 border-gray-300",
  placeholder = "Select option"
}) => {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="YES">YES</SelectItem>
        <SelectItem value="NO">NO</SelectItem>
        <SelectItem value="NA">NA</SelectItem>
      </SelectContent>
    </Select>
  );
};