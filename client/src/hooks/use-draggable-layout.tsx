import { useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { DropResult } from 'react-beautiful-dnd';

export interface CardSize {
  cols: number;
  rows: number;
}

export interface LayoutItem {
  id: string;
  component: 'timer' | 'sounds' | 'tasks' | 'notes' | 'test' | 'images';
  title: string;
  size: CardSize;
}

// Predefined card sizes for consistency
export const CARD_SIZES = {
  small: { cols: 1, rows: 3 },    // Small card
  medium: { cols: 1, rows: 4 },   // Standard card
  large: { cols: 2, rows: 4 },    // Wide card
  tall: { cols: 1, rows: 6 },     // Tall card
  extraTall: { cols: 1, rows: 8 }, // Extra tall card
  wide: { cols: 3, rows: 3 },     // Full width short
  hero: { cols: 2, rows: 6 },     // Large feature card
} as const;

const defaultLayout: LayoutItem[] = [
  { id: 'timer', component: 'timer', title: 'Focus Timer', size: CARD_SIZES.medium },
  { id: 'sounds', component: 'sounds', title: 'Ambient Sounds', size: CARD_SIZES.large },
  { id: 'tasks', component: 'tasks', title: 'Tasks', size: CARD_SIZES.tall },
  { id: 'notes', component: 'notes', title: 'Notes', size: CARD_SIZES.large },
  { id: 'images', component: 'images', title: 'Images', size: CARD_SIZES.tall },
  { id: 'test', component: 'test', title: 'Test', size: CARD_SIZES.tall },
];

export function useDraggableLayout() {
  const [layout, setLayout] = useLocalStorage<LayoutItem[]>('dashboard-layout', defaultLayout);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const items = Array.from(layout);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setLayout(items);
  };

  const resetLayout = () => {
    setLayout(defaultLayout);
  };

  return {
    layout,
    onDragEnd,
    resetLayout,
  };
}