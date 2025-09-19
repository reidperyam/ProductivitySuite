
import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';

export const TIMER_PRESETS = [15, 30, 45, 60] as const;
export type TimerPreset = typeof TIMER_PRESETS[number];

export function useTimer() {
  const [selectedDuration, setSelectedDurationStorage] = useLocalStorage<TimerPreset>('selectedDuration', 30);
  const [timeRemaining, setTimeRemaining] = useState(selectedDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalTime = selectedDuration * 60;
  const progress = ((totalTime - timeRemaining) / totalTime) * 100;

  // Play notification sound
  const playNotification = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  }, []);

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      setHasStarted(true);
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setHasStarted(false);
            playNotification();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, playNotification]);

  // Update time when duration changes (only if timer hasn't started)
  useEffect(() => {
    if (!hasStarted) {
      setTimeRemaining(selectedDuration * 60);
    }
  }, [selectedDuration, hasStarted]);

  const toggleTimer = () => {
    setIsRunning(prev => !prev);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setHasStarted(false);
    setTimeRemaining(selectedDuration * 60);
  };

  const setDuration = (duration: TimerPreset) => {
    setSelectedDurationStorage(duration);
    if (!hasStarted) {
      setTimeRemaining(duration * 60);
    }
  };

  return {
    timeRemaining,
    isRunning,
    selectedDuration,
    progress,
    toggleTimer,
    resetTimer,
    setDuration,
  };
}
