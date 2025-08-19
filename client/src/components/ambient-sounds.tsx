
import { Music, Volume2, Play, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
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
    isSoundSelected
  } = useAmbientSounds();

  // Add null check for sounds
  if (!sounds || sounds.length === 0) {
    return (
      <Card className="h-full flex flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center text-lg">
            <Music className="h-5 w-5 text-primary-500 mr-2" />
            Ambient Noise
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">Loading sounds...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-lg">
            <Music className="h-5 w-5 text-primary-500 mr-2" />
            Ambient Noise
          </CardTitle>
          <div className="flex items-center space-x-3">
            <Volume2 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <div className="w-20">
              <Slider
                value={[masterVolume]}
                onValueChange={(value) => setMasterVolume(value[0])}
                max={100}
                step={1}
                data-testid="slider-master-volume"
              />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400 font-mono w-8">
              {masterVolume}%
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        {/* Noise Selection */}
        <div className="flex-1 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {sounds && sounds.map((sound) => {
              const selected = isSoundSelected(sound.id);
              return (
                <button
                  key={sound.id}
                  onClick={() => toggleSoundSelection(sound.id)}
                  data-testid={`button-select-${sound.id}`}
                  className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center transition-all duration-300 border-2 ${
                    selected
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-md' 
                      : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="mb-2">
                    <i 
                      className={`${sound.icon} text-2xl`} 
                      style={{ color: selected ? sound.color : '#9ca3af' }} 
                    />
                  </div>
                  <p className={`text-sm font-medium ${
                    selected 
                      ? 'text-gray-900 dark:text-white' 
                      : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {sound.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Play Control */}
        <div className="flex justify-center">
          <Button
            onClick={togglePlayback}
            data-testid="button-play-noise"
            disabled={selectedSounds.length === 0}
            size="lg"
            className={`px-8 py-3 text-base font-medium ${
              isPlaying
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-primary-500 hover:bg-primary-600 text-white'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="h-5 w-5 mr-2" />
                Stop
              </>
            ) : (
              <>
                <Play className="h-5 w-5 mr-2" />
                Play Selected
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
