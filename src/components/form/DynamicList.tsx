import { type ReactNode } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface DynamicListProps<T = unknown> {
  title: string;
  items: T[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  renderItem: (index: number) => ReactNode;
  addButtonText?: string;
}

export function DynamicList<T = unknown>({
  title,
  items,
  onAdd,
  onRemove,
  renderItem,
  addButtonText = 'Add Item',
}: DynamicListProps<T>) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{title}</h3>
        <button type="button" onClick={onAdd} className="btn btn-sm btn-primary gap-2">
          <Plus size={16} />
          {addButtonText}
        </button>
      </div>

      <div className="space-y-4">
        {items.map((_, index) => (
          <div key={index} className="card bg-base-100 shadow-sm border border-base-300">
            <div className="card-body p-4">
              <div className="flex justify-between items-start mb-4">
                <span className="badge badge-neutral">Item {index + 1}</span>
                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="btn btn-ghost btn-sm btn-circle text-error"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              {renderItem(index)}
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-8 text-base-content/60">
            <p>No items added yet. Click the button above to add items.</p>
          </div>
        )}
      </div>
    </div>
  );
}