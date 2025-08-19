import { ReactNode } from "react";
import { Draggable } from "react-beautiful-dnd";
import { GripVertical } from "lucide-react";

function getGridSpanClasses(size: 'small' | 'medium' | 'large' | 'tall') {
  switch (size) {
    case 'small':
      return 'col-span-1 row-span-2 h-[150px]';
    case 'medium':
      return 'col-span-1 row-span-4 h-[300px]';
    case 'large':
      return 'col-span-2 row-span-4 h-[300px]';
    case 'tall':
      return 'col-span-1 row-span-8 h-[600px]';
    default:
      return 'col-span-1 row-span-4 h-[300px]';
  }
}

interface DraggableCardProps {
  id: string;
  index: number;
  title: string;
  size: 'small' | 'medium' | 'large' | 'tall';
  children: ReactNode;
}

export function DraggableCard({
  id,
  index,
  title,
  size,
  children,
}: DraggableCardProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`transition-all duration-300 ${getGridSpanClasses(size)} ${
            snapshot.isDragging
              ? "shadow-lg ring-2 ring-blue-500 ring-opacity-50 z-10"
              : ""
          }`}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300 h-full flex flex-col">
            <div
              {...provided.dragHandleProps}
              className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 cursor-grab active:cursor-grabbing hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 rounded-t-lg"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              <GripVertical className="h-5 w-5 text-gray-400 dark:text-gray-500" />
            </div>
            <div className="flex-1 flex flex-col">{children}</div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
