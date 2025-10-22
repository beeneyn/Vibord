// src/components/Board.tsx
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  DndContext,
  closestCenter,
  PointerSensor, // <-- This will now be used
  useSensor,    // <-- This will now be used
  useSensors,   // <-- This will now be used
  DragOverlay,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable'; // <-- This will now be used
import type { Column, User, Card } from '../types';
import ColumnComponent from './Column';
import CardComponent from './Card';

import { db } from '../firebaseConfig';
import { doc, setDoc, updateDoc } from 'firebase/firestore';
import { useDocumentData } from 'react-firebase-hooks/firestore';

// --- MOCK DATA (Same as before) ---
const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    cards: [
      { id: 'task-1', title: 'Welcome to Vibord!' },
      { id: 'task-2', title: 'Drag me to "In Progress"' },
    ],
  },
  { id: 'inprogress', title: 'In Progress', cards: [] },
  { id: 'done', title: 'Done', cards: [] },
];
// --- END MOCK DATA ---

interface BoardProps {
  user: User;
}

export default function Board({ user }: BoardProps) {
  const [columns, setColumns] = useState<Column[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const boardRef = doc(db, 'boards', user.uid);
  const [boardData, loading] = useDocumentData(boardRef);

  // --- This is the correct, safe useEffect ---
  useEffect(() => {
    if (loading) {
      return;
    }
    if (boardData && Array.isArray(boardData.columns)) {
      setColumns(boardData.columns);
    }
    else if (!boardData) {
      setDoc(boardRef, { columns: initialColumns });
      setColumns(initialColumns);
    }
    else {
      console.warn('Board data was missing or corrupted. Resetting board.');
      setDoc(boardRef, { columns: initialColumns });
      setColumns(initialColumns);
    }
  }, [boardData, loading, boardRef]);

  // --- THIS IS THE SENSORS DEFINITION I DELETED ---
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  // --- (handleAddCard is unchanged) ---
  function handleAddCard(columnId: string) {
    const title = window.prompt('New card title:');
    if (!title) return;
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title: title,
    };
    const newColumns = columns.map((col) => {
      if (col.id === columnId) {
        return { ...col, cards: [...col.cards, newCard] };
      }
      return col;
    });
    setColumns(newColumns);
    updateDoc(boardRef, { columns: newColumns });
  }

  // --- (handleDeleteCard is unchanged) ---
  function handleDeleteCard(cardId: string, columnId: string) {
    if (!window.confirm('Are you sure you want to delete this card?')) return;
    const newColumns = columns.map((col) => {
      if (col.id === columnId) {
        const newCards = col.cards.filter((card) => card.id !== cardId);
        return { ...col, cards: newCards };
      }
      return col;
    });
    setColumns(newColumns);
    updateDoc(boardRef, { columns: newColumns });
  }

  // --- THIS IS THE handleDragStart I BROKE ---
  function handleDragStart(event: DragStartEvent) {
    setIsDragging(true);
    const { active } = event; // <-- This uses 'event'
    const activeCol = columns.find((col) =>
      col.cards.some((card) => card.id === active.id)
    );
    const card = activeCol?.cards.find((card) => card.id === active.id);
    if (card) {
      setActiveCard(card);
    }
  }

  // --- THIS IS THE handleDragEnd I BROKE ---
  function handleDragEnd(event: DragEndEvent) {
    setIsDragging(false);
    setActiveCard(null);

    const { active, over } = event;
    if (!over) return;

    const activeCardId = active.id as string;
    const overId = over.id as string;
    const activeColumn = columns.find((col) =>
      col.cards.some((card) => card.id === activeCardId)
    );
    if (!activeColumn) return;
    const overColumn = columns.find((col) => col.id === overId) ||
      columns.find((col) => col.cards.some((card) => card.id === overId));
    if (!overColumn) return;

    // Case 1: Same column
    if (activeColumn.id === overColumn.id) {
      const colIndex = columns.findIndex((col) => col.id === activeColumn.id);
      const activeCardIndex = activeColumn.cards.findIndex((c) => c.id === activeCardId);
      const overCardIndex = overColumn.cards.findIndex((c) => c.id === overId);
      if (activeCardIndex === -1 || overCardIndex === -1) return;
      
      const newCards = arrayMove(activeColumn.cards, activeCardIndex, overCardIndex); // <-- This uses 'arrayMove'
      const newColumns = columns.map((col, idx) =>
        idx === colIndex ? { ...col, cards: newCards } : col
      );
      setColumns(newColumns);
      updateDoc(boardRef, { columns: newColumns });
    }
    // Case 2: Different column
    else {
      const activeCard = activeColumn.cards.find(c => c.id === activeCardId);
      if (!activeCard) return;
      const newActiveCards = activeColumn.cards.filter(c => c.id !== activeCardId);
      let overCardIndex = overColumn.cards.findIndex((c) => c.id === overId);
      if (overCardIndex === -1) {
        overCardIndex = overColumn.cards.length;
      }
      const newOverCards = [...overColumn.cards];
      newOverCards.splice(overCardIndex, 0, activeCard);
      const newColumns = columns.map(col => {
        if (col.id === activeColumn.id) {
          return { ...col, cards: newActiveCards };
        }
        if (col.id === overColumn.id) {
          return { ...col, cards: newOverCards };
        }
        return col;
      });
      setColumns(newColumns);
      updateDoc(boardRef, { columns: newColumns });
    }
  }

  // --- Simplified loading check ---
  if (loading) {
    return <p>Loading board...</p>;
  }

  return (
    <DndContext
      sensors={sensors} // <-- This now correctly uses the 'sensors' variable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      collisionDetection={closestCenter}
    >
      <div className="flex h-full w-full gap-4 overflow-x-auto">
        {columns.map((col) => (
          <ColumnComponent
            key={col.id}
            column={col}
            isDragging={isDragging}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
          />
        ))}
        <button className="w-72 flex-shrink-0 rounded-md bg-white/50 p-3 text-left font-medium text-gray-600 hover:bg-white/80">
          + Add another list
        </button>
      </div>

      {createPortal(
        <DragOverlay>
          {activeCard ? <CardComponent card={activeCard} /> : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
}