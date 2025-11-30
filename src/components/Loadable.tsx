import { Suspense } from "react";
import { cn } from "../lib/utils";

// Simple loading spinner component using shadcn styling
const LoadingSpinner = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center justify-center p-8", className)}>
      <div className="flex flex-col items-center space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="text-sm text-gray-600">Loading...</p>
      </div>
    </div>
  );
};

const Loadable = <P extends object>(Component: React.ComponentType<P>) => {
  const LoadableComponent = (props: P) => {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <Component {...props} />
      </Suspense>
    );
  };
  
  LoadableComponent.displayName = `Loadable(${Component.displayName || Component.name || 'Component'})`;
  return LoadableComponent;
};

export default Loadable;