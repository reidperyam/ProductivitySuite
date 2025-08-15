import { useState, useEffect } from 'react';
import { Clock, Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useTimer } from '@/hooks/use-timer';

export function FocusTimer() {
  const {
    timeRemaining,
    isRunning,
    currentSession,
    focusDuration,
    breakDuration,
    autoSwitchSessions,
    progress,
    toggleTimer,
    resetTimer,
    setFocusDuration,
    setBreakDuration,
    setAutoSwitchSessions
  } = useTimer();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <Clock className="h-5 w-5 text-primary-500 mr-2" />
          Focus Timer
        </h2>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            currentSession === 'focus' 
              ? 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200'
              : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
          }`}>
            {currentSession === 'focus' ? 'Focus Session' : 'Break Session'}
          </span>
        </div>
      </div>

      {/* Timer Display */}
      <div className="text-center mb-8">
        <div className="text-6xl sm:text-7xl font-bold text-gray-900 dark:text-white mb-2 font-mono">
          {formatTime(timeRemaining)}
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Timer Controls */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <Button 
          onClick={toggleTimer}
          data-testid="timer-toggle"
          className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3"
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
        <Button 
          onClick={resetTimer}
          data-testid="timer-reset"
          variant="secondary"
          className="px-6 py-3"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>

      {/* Timer Settings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="focus-duration" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Focus Duration (minutes)
          </Label>
          <Input
            id="focus-duration"
            data-testid="input-focus-duration"
            type="number"
            min="1"
            max="120"
            value={focusDuration}
            onChange={(e) => setFocusDuration(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <Label htmlFor="break-duration" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Break Duration (minutes)
          </Label>
          <Input
            id="break-duration"
            data-testid="input-break-duration"
            type="number"
            min="1"
            max="60"
            value={breakDuration}
            onChange={(e) => setBreakDuration(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="auto-switch"
            data-testid="checkbox-auto-switch"
            checked={autoSwitchSessions}
            onCheckedChange={(checked) => setAutoSwitchSessions(checked as boolean)}
          />
          <Label htmlFor="auto-switch" className="text-sm text-gray-700 dark:text-gray-300">
            Automatically switch between focus and break sessions
          </Label>
        </div>
      </div>
    </div>
  );
}
