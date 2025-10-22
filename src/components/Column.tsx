import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import type { Column } from '../types';
import CardComponent from './Card';
import { Plus } from 'lucide-react'; // <-- 1. IMPORT THE ICON

// --- 1. UPDATE ColumnProps ---
interface ColumnProps {
  column: Column;
  isDragging: boolean;
  onAddCard: (columnId: string) => void;
  onDeleteCard: (cardId: string, columnId: string) => void;
}

// --- 2. DESTRUCTURE NEW PROPS ---
export default function ColumnComponent({
  column,
  isDragging,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const cardIds = column.cards.map((card) => card.id);

  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className="flex w-72 flex-shrink-0 flex-col rounded-md bg-gray-100"
    >
      {/* Column Header */}
      <div className="flex items-center justify-between p-3">
        <h3 className="text-sm font-semibold text-gray-700">{column.title}</h3>
        {/* --- 3. HOOK UP THE '+' BUTTON --- */}
        <button
          onClick={() => onAddCard(column.id)}
          className="rounded-md p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {/* Column Body (Card List) */}
      <SortableContext
        items={cardIds}
        strategy={verticalListSortingStrategy}
      >
        <div
          className={`
            flex flex-1 flex-col gap-3 overflow-y-auto px-3 pb-3 min-h-[100px]
            transition-colors duration-150 ease-in-out
            ${
              isDragging
                ? 'border-2 border-dashed border-indigo-400'
                : 'border-2 border-transparent'
            }
          `}
        >
          {/* --- 4. PASS PROPS TO CARDCOMPONENT --- */}
          {column.cards.map((card) => (
            <CardComponent
              key={card.id}
              card={card}
              onDeleteCard={onDeleteCard}
              columnId={column.id}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}