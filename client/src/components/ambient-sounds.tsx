import { Music, Volume2, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useAmbientSounds } from '@/hooks/use-ambient-sounds';

export function AmbientSounds() {
  const { 
    sounds, 
    masterVolume, 
    setMasterVolume, 
    toggleSound,
    isPlaying 
  } = useAmbientSounds();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <Music className="h-5 w-5 text-primary-500 mr-2" />
          Ambient Sounds
        </h2>
      </div>

      {/* Volume Display */}
      <div className="text-center mb-8">
        <div className="text-6xl sm:text-7xl font-bold text-gray-900 dark:text-white mb-2 font-mono">
          {masterVolume}%
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${masterVolume}%` }}
          />
        </div>
      </div>

      {/* Volume Controls */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <Button 
          onClick={() => toggleSound('whitenoise')}
          data-testid="button-sound-whitenoise"
          className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3"
        >
          {isPlaying('whitenoise') ? (
            <>
              <Pause className="h-4 w-4 mr-2" />
              Stop
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Play
            </>
          )}
        </Button>
      </div>

      {/* Volume Settings */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Master Volume
          </label>
          <div className="flex items-center space-x-3">
            <Volume2 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <div className="flex-1">
              <Slider
                value={[masterVolume]}
                onValueChange={(value) => setMasterVolume(value[0])}
                max={100}
                step={1}
                data-testid="slider-master-volume"
              />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400 font-mono w-10">
              {masterVolume}%
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="text-center">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            White noise generator for enhanced focus
          </span>
        </div>
      </div>
    </div>
  );
}
