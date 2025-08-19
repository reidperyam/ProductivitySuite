import { ReactNode } from "react";
import { Draggable } from "react-beautiful-dnd";
import { GripVertical } from "lucide-react";

interface DraggableCardProps {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}

export function DraggableCard({
  id,
  index,
  title,
  children,
}: DraggableCardProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`w-[350px] ${
            id === 'test' ? 'h-[612px]' : 'h-[300px]'
          } transition-all duration-300 ${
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
