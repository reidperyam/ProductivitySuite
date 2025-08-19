
import { Music, Volume2, Play, Square, VolumeX, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useAmbientSounds } from '@/hooks/use-ambient-sounds';

export function AmbientSounds() {
  const { 
    sounds, 
    masterVolume, 
    setMasterVolume, 
    selectedSounds,
    isPlaying,
    toggleSoundSelection,
    togglePlayback,
    isSoundSelected,
    playingSounds,
    volumes,
    setVolume,
    stopAllSounds,
    isAnyPlaying,
    activeSoundsCount
  } = useAmbientSounds();

  const toggleSound = (soundId: string) => {
    if (playingSounds[soundId]) {
      // Stop the sound
      toggleSoundSelection(soundId);
    } else {
      // Start the sound
      toggleSoundSelection(soundId);
    }
  };

  if (!sounds || sounds.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <Volume2 className="h-5 w-5 text-primary-500 mr-2" />
            Ambient Sounds
          </h2>
        </div>
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          Loading sounds...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <Volume2 className="h-5 w-5 text-primary-500 mr-2" />
          Ambient Sounds
        </h2>
        <Button
          onClick={stopAllSounds}
          data-testid="button-stop-all"
          variant="ghost"
          size="sm"
          className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400"
          disabled={!isAnyPlaying}
        >
          <VolumeX className="h-4 w-4 mr-1" />
          Stop All
        </Button>
      </div>

      {/* Sounds Content */}
      <div className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sounds.map((sound) => (
            <div
              key={sound.id}
              className={`p-4 rounded-lg border transition-all duration-300 ${
                playingSounds[sound.id] 
                  ? 'bg-primary-100 dark:bg-primary-900 border-primary-500 dark:border-primary-500' 
                  : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <sound.icon className={`h-5 w-5 mr-2 ${
                    playingSounds[sound.id] 
                      ? 'text-primary-800 dark:text-primary-200' 
                      : 'text-gray-600 dark:text-gray-300'
                  }`} />
                  <span className={`font-medium ${
                    playingSounds[sound.id] 
                      ? 'text-primary-800 dark:text-primary-200' 
                      : 'text-gray-900 dark:text-white'
                  }`}>
                    {sound.name}
                  </span>
                </div>
                <Button
                  onClick={() => toggleSound(sound.id)}
                  data-testid={`button-toggle-${sound.id}`}
                  variant={playingSounds[sound.id] ? "default" : "outline"}
                  size="sm"
                  className={playingSounds[sound.id] 
                    ? 'bg-primary-500 hover:bg-primary-600 text-white' 
                    : ''
                  }
                >
                  {playingSounds[sound.id] ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </Button>
              </div>
              {playingSounds[sound.id] && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Volume</span>
                    <span className="text-gray-900 dark:text-white font-mono">
                      {Math.round((volumes[sound.id] || 0.5) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volumes[sound.id] || 0.5}
                    onChange={(e) => setVolume(sound.id, parseFloat(e.target.value))}
                    data-testid={`slider-volume-${sound.id}`}
                    className="slider w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sounds Stats */}
      {activeSoundsCount > 0 && (
        <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span data-testid="text-active-sounds">
              {activeSoundsCount} sound{activeSoundsCount === 1 ? '' : 's'} playing
            </span>
            <span>
              Master Volume: {Math.round((masterVolume || 0.5) * 100)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
