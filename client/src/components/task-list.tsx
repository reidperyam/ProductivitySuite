import { useState } from 'react';
import { CheckSquare, Plus, X, Trash2, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import type { Task } from '@shared/schema';

export function TaskList() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [newTaskText, setNewTaskText] = useState('');

  // Migrate existing tasks to include order field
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
      setTasks([...migratedTasks, newTask]);
      setNewTaskText('');
    }
  };

  const toggleTask = (id: string) => {
    setTasks(migratedTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (id: string) => {
    setTasks(migratedTasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(migratedTasks.filter(task => !task.completed));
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
    <div className="bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-850 rounded-xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 p-8 transition-all duration-300 hover:shadow-xl backdrop-blur-sm">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent flex items-center">
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-lg mr-3 shadow-lg">
            <CheckSquare className="h-5 w-5 text-white" />
          </div>
          Tasks
        </h2>
        <Button
          onClick={clearCompleted}
          data-testid="button-clear-completed"
          variant="ghost"
          size="sm"
          className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-all duration-200 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg px-3 py-2"
          disabled={completedCount === 0}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Clear completed
        </Button>
      </div>

      {/* Add New Task */}
      <div className="mb-8">
        <div className="flex space-x-4">
          <Input
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            data-testid="input-new-task"
            className="flex-1 bg-white/80 dark:bg-gray-900/80 border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200 shadow-sm"
          />
          <Button
            onClick={addTask}
            data-testid="button-add-task"
            disabled={!newTaskText.trim()}
            className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Task List */}
      <div className="max-h-96 overflow-y-auto overflow-x-hidden rounded-xl">
        {migratedTasks.length === 0 ? (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <CheckSquare className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-lg font-medium mb-2">No tasks yet</p>
            <p className="text-sm opacity-75">Add your first task above to get started!</p>
          </div>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="tasks">
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`space-y-4 transition-all duration-300 ${
                    snapshot.isDraggingOver 
                      ? 'bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/20 rounded-xl p-4 border-2 border-dashed border-primary-300 dark:border-primary-600 shadow-inner' 
                      : 'p-2'
                  }`}
                >
                  {sortedTasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          data-testid={`task-item-${task.id}`}
                          className={`flex items-center space-x-4 p-4 bg-gradient-to-r from-white to-gray-50/80 dark:from-gray-700 dark:to-gray-750 rounded-xl border border-gray-200/60 dark:border-gray-600/60 transition-all duration-300 hover:shadow-md hover:scale-[1.02] ${
                            task.completed ? 'opacity-60' : ''
                          } ${
                            snapshot.isDragging 
                              ? 'shadow-2xl bg-white dark:bg-gray-600 ring-2 ring-primary-500 ring-opacity-50 scale-105' 
                              : ''
                          }`}
                        >
                          <div 
                            {...provided.dragHandleProps}
                            className="text-gray-400 dark:text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 cursor-grab active:cursor-grabbing transition-colors duration-200 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600"
                          >
                            <GripVertical className="h-4 w-4" />
                          </div>
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                            data-testid={`checkbox-task-${task.id}`}
                            className="data-[state=checked]:bg-gradient-to-br data-[state=checked]:from-primary-500 data-[state=checked]:to-primary-600 data-[state=checked]:border-primary-500"
                          />
                          <span 
                            className={`flex-1 text-base font-medium transition-all duration-200 ${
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
                            className="text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-all duration-200"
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

      {/* Task Stats */}
      {migratedTasks.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-600">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300" data-testid="text-task-total">
                {migratedTasks.length} tasks total
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-br from-success-400 to-success-600 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300" data-testid="text-task-completed">
                {completedCount} completed
              </span>
            </div>
          </div>
          {migratedTasks.length > 0 && (
            <div className="mt-3">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-success-400 to-success-600 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(completedCount / migratedTasks.length) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
