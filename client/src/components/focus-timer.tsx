import { Clock, Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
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
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        {/* Timer Display */}
        <div className="flex-1 flex flex-col justify-center items-center mb-6">
          <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6 font-mono">
            {formatTime(timeRemaining)}
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Duration Presets */}
        <div className="flex justify-center mb-6">
          <div className="flex gap-3 p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
            {TIMER_PRESETS.map((duration) => (
              <Button
                key={duration}
                onClick={() => setDuration(duration)}
                data-testid={`button-preset-${duration}`}
                disabled={isRunning}
                variant={selectedDuration === duration ? "default" : "outline"}
                size="sm"
                className={`h-8 w-12 text-xs font-medium flex items-center justify-center ${
                  selectedDuration === duration
                    ? 'bg-primary-500 hover:bg-primary-600 text-white border-primary-500'
                    : 'border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 bg-white dark:bg-gray-800'
                }`}
              >
                {duration}m
              </Button>
            ))}
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex justify-center">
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
      </CardContent>
    </Card>
  );
}