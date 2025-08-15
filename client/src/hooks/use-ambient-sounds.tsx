import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { AMBIENT_SOUNDS, generateWhiteNoise, generatePinkNoise, generateBrownNoise, generateGreyNoise } from '@/lib/ambient-sounds';
import type { AmbientSound } from '@shared/schema';

export function useAmbientSounds() {
  const [masterVolume, setMasterVolumeStorage] = useLocalStorage('masterVolume', 50);
  const [selectedSounds, setSelectedSounds] = useLocalStorage<string[]>('selectedSounds', []);
  const [isPlaying, setIsPlaying] = useLocalStorage('isPlayingNoise', false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioNodesRef = useRef<Map<string, { source: AudioBufferSourceNode; gainNode: GainNode }>>(new Map());

  // Ensure clean state on initialization - stop any sounds if playing but no sounds selected
  useEffect(() => {
    if (isPlaying && selectedSounds.length === 0) {
      setIsPlaying(false);
      audioNodesRef.current.forEach((audioNode) => {
        audioNode.source.stop();
      });
      audioNodesRef.current.clear();
    }
  }, []);

  // Initialize audio context
  useEffect(() => {
    const initAudioContext = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    };

    // Initialize on first user interaction
    const handleUserInteraction = () => {
      initAudioContext();
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const createLoopingSource = async (soundId: string): Promise<{ source: AudioBufferSourceNode; gainNode: GainNode } | null> => {
    if (!audioContextRef.current) return null;

    const audioContext = audioContextRef.current;
    let audioBuffer: AudioBuffer;
    
    // Generate appropriate audio buffer based on sound type
    switch (soundId) {
      case 'whitenoise':
        audioBuffer = generateWhiteNoise(audioContext, 2); // 2 seconds loop
        break;
      case 'pinknoise':
        audioBuffer = generatePinkNoise(audioContext, 3); // Pink noise - softer than white noise
        break;
      case 'brownnoise':
        audioBuffer = generateBrownNoise(audioContext, 4); // Brown noise - deeper, bass-heavy
        break;
      case 'greynoise':
        audioBuffer = generateGreyNoise(audioContext, 3); // Grey noise - psychoacoustically balanced
        break;
      default:
        return null;
    }

    const source = audioContext.createBufferSource();
    const gainNode = audioContext.createGain();

    source.buffer = audioBuffer;
    source.loop = true;
    source.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Set volume based on master volume
    gainNode.gain.setValueAtTime((masterVolume / 100) * 0.3, audioContext.currentTime);

    source.start();
    return { source, gainNode };
  };

  const toggleSoundSelection = async (soundId: string) => {
    if (selectedSounds.includes(soundId)) {
      // Deselecting a sound - stop it if playing and remove from selection
      const audioNode = audioNodesRef.current.get(soundId);
      if (audioNode) {
        audioNode.source.stop();
        audioNodesRef.current.delete(soundId);
      }
      setSelectedSounds(selectedSounds.filter(id => id !== soundId));
    } else {
      // Selecting a sound - add to selection and start immediately if player is running
      const newSelectedSounds = [...selectedSounds, soundId];
      setSelectedSounds(newSelectedSounds);
      
      // If player is currently running, start this new sound immediately
      if (isPlaying && audioContextRef.current) {
        const audioNode = await createLoopingSource(soundId);
        if (audioNode) {
          audioNodesRef.current.set(soundId, audioNode);
        }
      }
    }
  };

  const startSelectedSounds = async () => {
    if (!audioContextRef.current || selectedSounds.length === 0) return;

    // Stop any currently playing sounds that are not selected
    const currentlyPlaying = Array.from(audioNodesRef.current.keys());
    currentlyPlaying.forEach(soundId => {
      if (!selectedSounds.includes(soundId)) {
        const audioNode = audioNodesRef.current.get(soundId);
        if (audioNode) {
          audioNode.source.stop();
          audioNodesRef.current.delete(soundId);
        }
      }
    });

    // Start all selected sounds that aren't already playing
    for (const soundId of selectedSounds) {
      if (!audioNodesRef.current.has(soundId)) {
        const audioNode = await createLoopingSource(soundId);
        if (audioNode) {
          audioNodesRef.current.set(soundId, audioNode);
        }
      }
    }
    setIsPlaying(true);
  };

  const stopAllSounds = () => {
    audioNodesRef.current.forEach((audioNode) => {
      audioNode.source.stop();
    });
    audioNodesRef.current.clear();
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopAllSounds();
    } else {
      startSelectedSounds();
    }
  };

  const setMasterVolume = (volume: number) => {
    setMasterVolumeStorage(volume);
    
    // Update volume for all active sounds
    audioNodesRef.current.forEach((audioNode) => {
      if (audioContextRef.current) {
        audioNode.gainNode.gain.setValueAtTime(
          (volume / 100) * 0.3, 
          audioContextRef.current.currentTime
        );
      }
    });
  };

  const isSoundSelected = (soundId: string) => {
    return selectedSounds.includes(soundId);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      audioNodesRef.current.forEach((audioNode) => {
        audioNode.source.stop();
      });
      audioNodesRef.current.clear();
    };
  }, []);

  return {
    sounds: AMBIENT_SOUNDS,
    masterVolume,
    setMasterVolume,
    selectedSounds,
    isPlaying,
    toggleSoundSelection,
    togglePlayback,
    isSoundSelected,
  };
}
