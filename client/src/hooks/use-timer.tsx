import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';

type SessionType = 'focus' | 'break';

interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  currentSession: SessionType;
  focusDuration: number;
  breakDuration: number;
  autoSwitchSessions: boolean;
  progress: number;
}

export function useTimer() {
  const [focusDuration, setFocusDurationStorage] = useLocalStorage('focusDuration', 25);
  const [breakDuration, setBreakDurationStorage] = useLocalStorage('breakDuration', 5);
  const [autoSwitchSessions, setAutoSwitchSessionsStorage] = useLocalStorage('autoSwitchSessions', true);
  
  const [currentSession, setCurrentSession] = useState<SessionType>('focus');
  const [timeRemaining, setTimeRemaining] = useState(focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalTime = currentSession === 'focus' ? focusDuration * 60 : breakDuration * 60;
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
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            playNotification();
            
            if (autoSwitchSessions) {
              const nextSession = currentSession === 'focus' ? 'break' : 'focus';
              setCurrentSession(nextSession);
              return nextSession === 'focus' ? focusDuration * 60 : breakDuration * 60;
            }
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
  }, [isRunning, currentSession, focusDuration, breakDuration, autoSwitchSessions, playNotification]);

  // Update time when durations change
  useEffect(() => {
    if (!isRunning) {
      setTimeRemaining(currentSession === 'focus' ? focusDuration * 60 : breakDuration * 60);
    }
  }, [focusDuration, breakDuration, currentSession, isRunning]);

  const toggleTimer = () => {
    setIsRunning(prev => !prev);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setCurrentSession('focus');
    setTimeRemaining(focusDuration * 60);
  };

  const setFocusDuration = (duration: number) => {
    setFocusDurationStorage(duration);
    if (!isRunning && currentSession === 'focus') {
      setTimeRemaining(duration * 60);
    }
  };

  const setBreakDuration = (duration: number) => {
    setBreakDurationStorage(duration);
    if (!isRunning && currentSession === 'break') {
      setTimeRemaining(duration * 60);
    }
  };

  const setAutoSwitchSessions = (value: boolean) => {
    setAutoSwitchSessionsStorage(value);
  };

  return {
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
    setAutoSwitchSessions,
  };
}
