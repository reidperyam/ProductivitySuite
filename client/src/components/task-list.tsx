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
      </div>

      

      {/* Task Stats Display */}
      <div className="text-center mb-8">
        <div className="text-6xl sm:text-7xl font-bold text-gray-900 dark:text-white mb-2 font-mono">
          {completedCount}/{tasks.length}
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
            style={{ width: `${tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3 max-h-40 overflow-y-auto mb-6">
        {tasks.length === 0 ? (
          <div className="text-center py-4 text-gray-500 dark:text-gray-400">
            No tasks yet. Add one below!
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

      {/* Task Controls */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <Button
          onClick={clearCompleted}
          data-testid="button-clear-completed"
          variant="secondary"
          className="px-6 py-3"
          disabled={completedCount === 0}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Clear
        </Button>
      </div>

      {/* Add New Task */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Add New Task
          </label>
          <div className="flex space-x-3">
            <Input
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter task description..."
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
      </div>

      <div className="mt-4">
        <div className="text-center">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            Track your progress with task completion
          </span>
        </div>
      </div>
    </div>
  );
}
