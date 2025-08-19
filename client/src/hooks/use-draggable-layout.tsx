import { useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { DropResult } from 'react-beautiful-dnd';

export interface LayoutItem {
  id: string;
  component: 'timer' | 'sounds' | 'tasks' | 'notes' | 'test';
  title: string;
}

const defaultLayout: LayoutItem[] = [
  { id: 'timer', component: 'timer', title: 'Focus Timer' },
  { id: 'sounds', component: 'sounds', title: 'Ambient Sounds' },
  { id: 'tasks', component: 'tasks', title: 'Tasks' },
  { id: 'notes', component: 'notes', title: 'Scratch Pad' },
  { id: 'test', component: 'test', title: 'Test' },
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