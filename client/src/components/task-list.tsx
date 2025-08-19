import { useState } from 'react';
import { CheckSquare, Plus, X, Trash2, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import type { Task } from '@shared/schema';

export function TaskList() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [newTaskText, setNewTaskText] = useState('');

  // Migrate existing tasks to include order field and ensure we're working with the latest state
  const migratedTasks = tasks.map((task, index) => ({
    ...task,
    order: task.order !== undefined ? task.order : index,
  }));

  const addTask = () => {
    if (newTaskText.trim()) {
      const maxOrder = migratedTasks.length > 0 ? Math.max(...migratedTasks.map(t => t.order || 0)) : -1;
      const newTask: Task = {
        id: Date.now().toString(),
        text: newTaskText.trim(),
        completed: false,
        createdAt: new Date(),
        order: maxOrder + 1,
      };
      const updatedTasks = [...migratedTasks, newTask];
      setTasks(updatedTasks);
      setNewTaskText('');
    }
  };

  const toggleTask = (id: string) => {
    const updatedTasks = migratedTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const removeTask = (id: string) => {
    const updatedTasks = migratedTasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  const clearCompleted = () => {
    const updatedTasks = migratedTasks.filter(task => !task.completed);
    setTasks(updatedTasks);
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const items = Array.from(sortedTasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order values based on new positions
    const updatedTasks = items.map((task, index) => ({
      ...task,
      order: index,
    }));

    setTasks(updatedTasks);
  };

  // Sort tasks by order for consistent display
  const sortedTasks = [...migratedTasks].sort((a, b) => a.order - b.order);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const completedCount = migratedTasks.filter(task => task.completed).length;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <Button
            onClick={clearCompleted}
            data-testid="button-clear-completed"
            variant="ghost"
            size="sm"
            className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400"
            disabled={completedCount === 0}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear completed
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        {/* Add New Task */}
        <div className="mb-6">
          <div className="flex space-x-3">
            <Input
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a new task..."
              data-testid="input-new-task"
              className="flex-1"
            />
            <Button
              onClick={addTask}
              data-testid="button-add-task"
              disabled={!newTaskText.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {migratedTasks.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
              No tasks yet. Add one above to get started!
            </div>
          ) : (
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="tasks">
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`space-y-3 transition-colors duration-200 ${
                      snapshot.isDraggingOver 
                        ? 'bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2 border-2 border-dashed border-blue-300 dark:border-blue-600' 
                        : ''
                    }`}
                  >
                    {sortedTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            data-testid={`task-item-${task.id}`}
                            className={`flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-all duration-300 ${
                              task.completed ? 'opacity-75' : ''
                            } ${
                              snapshot.isDragging 
                                ? 'shadow-lg bg-white dark:bg-gray-600 ring-2 ring-blue-500 ring-opacity-50' 
                                : ''
                            }`}
                          >
                            <div 
                              {...provided.dragHandleProps}
                              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 cursor-grab active:cursor-grabbing"
                            >
                              <GripVertical className="h-4 w-4" />
                            </div>
                            <Checkbox
                              checked={task.completed}
                              onCheckedChange={() => toggleTask(task.id)}
                              data-testid={`checkbox-task-${task.id}`}
                            />
                            <span 
                              className={`flex-1 text-sm ${
                                task.completed 
                                  ? 'text-gray-500 dark:text-gray-400 line-through' 
                                  : 'text-gray-900 dark:text-white'
                              }`}
                            >
                              {task.text}
                            </span>
                            <Button
                              onClick={() => removeTask(task.id)}
                              data-testid={`button-remove-task-${task.id}`}
                              variant="ghost"
                              size="sm"
                              className="text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 p-1"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          )}
        </div>
      </CardContent>

      {/* Task Stats */}
      {migratedTasks.length > 0 && (
        <CardFooter className="pt-4 border-t border-gray-200 dark:border-gray-600">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 w-full">
            <span data-testid="text-task-total">{migratedTasks.length} tasks total</span>
            <span data-testid="text-task-completed">{completedCount} completed</span>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}