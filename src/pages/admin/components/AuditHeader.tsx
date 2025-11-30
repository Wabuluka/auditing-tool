import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";

export const AuditHeader = () => {
  return (
    <div className="bg-primary text-primary-foreground p-6 print:p-4">
      <h1 className="text-3xl font-bold mb-6">Overall Audit Strategy and Plan</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <Label htmlFor="client" className="text-primary-foreground font-medium">Client:</Label>
            <Input id="client" className="bg-background text-foreground" />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <Label htmlFor="period" className="text-primary-foreground font-medium">Period ended:</Label>
            <Input id="period" type="date" className="bg-background text-foreground" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <Label htmlFor="prepared-by" className="text-primary-foreground font-medium">Prepared by:</Label>
            <Input id="prepared-by" className="bg-background text-foreground" />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <Label htmlFor="prep-date" className="text-primary-foreground font-medium">Date:</Label>
            <Input id="prep-date" type="date" className="bg-background text-foreground" />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <Label htmlFor="reviewed-by" className="text-primary-foreground font-medium">Reviewed by:</Label>
            <Input id="reviewed-by" className="bg-background text-foreground" />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <Label htmlFor="review-date" className="text-primary-foreground font-medium">Date:</Label>
            <Input id="review-date" type="date" className="bg-background text-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
};
