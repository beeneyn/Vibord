// src/types.ts
import type { User as FirebaseUser } from 'firebase/auth';

// This is our main User object
export type User = FirebaseUser;

// This is our Kanban Card
export interface Card {
  id: string;
  title: string;
  // We can add more later, like description, labels, etc.
}

// This is our Kanban Column/List
export interface Column {
  id: string;
  title: string;
  cards: Card[];
}