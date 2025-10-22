// src/components/Card.tsx
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Card } from '../types';
import { X } from 'lucide-react'; // <-- 1. IMPORT THE ICON

// --- 1. UPDATE CardProps ---
interface CardProps {
  card: Card;
  onDeleteCard?: (cardId: string, columnId: string) => void;
  columnId?: string;
}

// --- 2. DESTRUCTURE PROPS ---
export default function CardComponent({ card, onDeleteCard, columnId }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    // Fix for when we delete a card
    // We pass a 'dummy' card to the DragOverlay
    data: {
      card: card,
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1, // Let's make it 50% opaque, not fully hidden
  };

  // --- 3. HANDLE DELETE BUTTON CLICK ---
  const handleDeleteClick = (e: React.MouseEvent) => {
    // This is CRITICAL. It stops the drag event
    // from firing when we click the delete button.
    e.stopPropagation();
    
    if (onDeleteCard && columnId) {
      onDeleteCard(card.id, columnId);
    }
  };

  // This check is for the <DragOverlay> component.
  // The overlay renders a <CardComponent> but doesn't pass it
  // the delete function, so we hide the button.
  const isDeleteEnabled = onDeleteCard && columnId;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        rounded-md border bg-white p-3 shadow-sm relative
        group
        ${isDragging ? 'shadow-lg' : ''}
      `}
    >
      <p className="text-sm font-medium text-gray-900">{card.title}</p>
      
      {/* --- 4. ADD THE DELETE BUTTON UI --- */}
      {isDeleteEnabled && (
        <button
          onClick={handleDeleteClick}
          className="
            absolute top-1 right-1 h-5 w-5
            items-center justify-center rounded-full
            bg-white text-gray-400
            opacity-0 group-hover:opacity-100 
            hover:bg-gray-100 hover:text-gray-600
            hidden group-hover:flex
          "
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}