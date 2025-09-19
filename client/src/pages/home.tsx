import { Brain, RotateCcw } from "lucide-react";
import { FocusTimer } from "@/components/focus-timer";
import { AmbientSounds } from "@/components/ambient-sounds";
import { TaskList } from "@/components/task-list";
import { NotesSection } from "@/components/notes-section";
import { TestCard } from "@/components/test-card";
import { ImageHolder } from "@/components/image-holder";
import { DraggableCard } from "@/components/draggable-card";
import { useTheme } from "@/components/theme-provider";
import { useDraggableLayout } from "@/hooks/use-draggable-layout";
import { Sun, Moon } from "lucide-react";
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import { Button } from "@/components/ui/button";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { layout, onDragEnd, resetLayout } = useDraggableLayout();

  const renderComponent = (componentType: string) => {
    switch (componentType) {
      case 'timer':
        return <FocusTimer />;
      case 'sounds':
        return <AmbientSounds />;
      case 'tasks':
        return <TaskList />;
      case 'notes':
        return <NotesSection />;
      case 'test':
        return <TestCard />;
      case 'images':
        return <ImageHolder />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <Brain className="h-6 w-6 text-primary-500 mr-2" />
                Focus Hub
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                onClick={resetLayout}
                data-testid="button-reset-layout"
                variant="ghost"
                size="sm"
                className="text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400"
              >
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset Layout
              </Button>
              <button
                onClick={toggleTheme}
                data-testid="theme-toggle"
                className="relative inline-flex items-center h-6 rounded-full w-11 bg-gray-200 dark:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                <span className="sr-only">Toggle theme</span>
                <span className={`inline-block w-4 h-4 transform bg-white dark:bg-gray-200 rounded-full transition-transform duration-300 shadow-lg ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`}>
                  {theme === 'light' ? (
                    <Sun className="h-3 w-3 text-yellow-500 absolute inset-0.5" />
                  ) : (
                    <Moon className="h-3 w-3 text-blue-400 absolute inset-0.5" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="dashboard">
            {(provided, snapshot) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className={`grid grid-cols-3 auto-rows-[80px] gap-3 min-h-[500px] transition-colors duration-200 ${
                  snapshot.isDraggingOver 
                    ? 'bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-dashed border-blue-300 dark:border-blue-600' 
                    : ''
                }`}
              >
                {layout.map((item, index) => (
                  <DraggableCard
                    key={item.id}
                    id={item.id}
                    index={index}
                    title={item.title}
                    size={item.size}
                  >
                    {renderComponent(item.component)}
                  </DraggableCard>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </main>
    </div>
  );
}