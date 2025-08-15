import { useState } from 'react';
import { CheckSquare, Plus, X, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Task } from '@shared/schema';

export function TaskList() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [newTaskText, setNewTaskText] = useState('');

  const addTask = () => {
    if (newTaskText.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        text: newTaskText.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTasks([...tasks, newTask]);
      setNewTaskText('');
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <CheckSquare className="h-5 w-5 text-primary-500 mr-2" />
          Tasks
        </h2>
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
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No tasks yet. Add one above to get started!
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task.id}
              data-testid={`task-item-${task.id}`}
              className={`flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-all duration-300 ${
                task.completed ? 'opacity-75' : ''
              }`}
            >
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
          ))
        )}
      </div>

      {/* Task Stats */}
      {tasks.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span data-testid="text-task-total">{tasks.length} tasks total</span>
            <span data-testid="text-task-completed">{completedCount} completed</span>
          </div>
        </div>
      )}
    </div>
  );
}
