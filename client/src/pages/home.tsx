import { Brain } from "lucide-react";
import { FocusTimer } from "@/components/focus-timer";
import { AmbientSounds } from "@/components/ambient-sounds";
import { TaskList } from "@/components/task-list";
import { NotesSection } from "@/components/notes-section";
import { useTheme } from "@/components/theme-provider";
import { Sun, Moon } from "lucide-react";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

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
            <div className="flex items-center space-x-4">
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Timer */}
          <div className="lg:col-span-2">
            <FocusTimer />
          </div>

          {/* Right Column: Tasks and Notes */}
          <div className="space-y-6">
            <TaskList />
            <NotesSection />
          </div>
        </div>

        {/* Bottom Section: Ambient Sounds */}
        <div className="mt-8">
          <AmbientSounds />
        </div>
      </main>
    </div>
  );
}
