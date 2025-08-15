import { Music, Volume2 } from 'lucide-react';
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

      {/* Sound Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {sounds.map((sound) => {
          const playing = isPlaying(sound.id);
          return (
            <div key={sound.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 text-center transition-colors duration-300">
              <div className="mb-4">
                <i className={`${sound.icon} text-3xl mb-3`} style={{ color: sound.color }} />
                <p className="text-lg font-medium text-gray-900 dark:text-white">{sound.name}</p>
              </div>
              <Button
                onClick={() => toggleSound(sound.id)}
                data-testid={`button-sound-${sound.id}`}
                variant={playing ? "default" : "secondary"}
                size="lg"
                className={`w-full text-base px-6 py-3 ${
                  playing
                    ? 'bg-primary-500 hover:bg-primary-600 text-white' 
                    : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300'
                }`}
                style={playing ? { backgroundColor: sound.color, borderColor: sound.color } : {}}
              >
                <i className={`fas ${playing ? 'fa-pause' : 'fa-play'} mr-2`} />
                {playing ? 'Stop' : 'Play'}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
