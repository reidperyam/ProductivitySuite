import { Clock, Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTimer, TIMER_PRESETS, type TimerPreset } from '@/hooks/use-timer';

export function FocusTimer() {
  const {
    timeRemaining,
    isRunning,
    selectedDuration,
    progress,
    toggleTimer,
    resetTimer,
    setDuration
  } = useTimer();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <Clock className="h-5 w-5 text-primary-500 mr-2" />
          Focus Timer
        </h2>
        <Button
          onClick={resetTimer}
          data-testid="button-reset-timer"
          variant="ghost"
          size="sm"
          className="text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400"
          disabled={timeRemaining === selectedDuration * 60}
        >
          <RotateCcw className="h-4 w-4 mr-1" />
          Reset
        </Button>
      </div>

      {/* Timer Content */}
      <div className="mb-6">
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6 font-mono">
            {formatTime(timeRemaining)}
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Timer Controls */}
          <Button
            onClick={toggleTimer}
            data-testid="timer-toggle"
            className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
        </div>

        {/* Duration Presets */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TIMER_PRESETS.map((duration) => (
            <Button
              key={duration}
              onClick={() => setDuration(duration)}
              data-testid={`button-preset-${duration}`}
              disabled={isRunning}
              variant={selectedDuration === duration ? "default" : "outline"}
              className={`h-10 text-sm font-medium flex items-center justify-center ${
                selectedDuration === duration
                  ? 'bg-primary-500 hover:bg-primary-600 text-white border-primary-500'
                  : 'border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500'
              }`}
            >
              {duration}m
            </Button>
          ))}
        </div>
      </div>

      {/* Timer Stats */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Session: {selectedDuration} minutes</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
      </div>
    </div>
  );
}