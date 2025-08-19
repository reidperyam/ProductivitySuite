import { ReactNode } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { GripVertical } from 'lucide-react';

interface DraggableCardProps {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}

export function DraggableCard({ id, index, title, children }: DraggableCardProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`flex-1 min-w-[300px] max-w-[400px] transition-all duration-300 ${
            snapshot.isDragging 
              ? 'shadow-lg ring-2 ring-blue-500 ring-opacity-50 z-10' 
              : ''
          }`}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300 h-full">
            <div 
              {...provided.dragHandleProps}
              className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 cursor-grab active:cursor-grabbing hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              <GripVertical className="h-5 w-5 text-gray-400 dark:text-gray-500" />
            </div>
            <div className="p-0">
              {children}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}

interface DraggableCardProps {
  id: string;
  index: number;
  children: ReactNode;
  title: string;
}

export function DraggableCard({ id, index, children, title }: DraggableCardProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`transition-all duration-200 ${
            snapshot.isDragging 
              ? 'rotate-2 scale-105 shadow-xl z-50' 
              : 'hover:shadow-lg'
          }`}
        >
          <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            {/* Drag Handle */}
            <div
              {...provided.dragHandleProps}
              className="absolute top-2 right-2 z-10 p-1 rounded cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 opacity-60 hover:opacity-100 transition-all duration-200 drag-handle-animation"
              data-testid={`drag-handle-${id}`}
              title={`Drag to reorder ${title}`}
            >
              <GripVertical className="h-4 w-4" />
            </div>
            
            {/* Card Content */}
            <div className="pr-8">
              {children}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}