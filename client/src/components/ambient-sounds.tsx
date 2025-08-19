import { Music, Volume2, Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { useAmbientSounds } from "@/hooks/use-ambient-sounds";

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
  } = useAmbientSounds();

  // Add null check for sounds
  if (!sounds || sounds.length === 0) {
    return (
      <Card className="h-full flex flex-col">
        <CardHeader className="pb-4"></CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">Loading sounds...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-6">
            <Volume2 className="h-8 w-8 text-gray-500 dark:text-gray-400 pl-4" />
            <div className="w-40">
              <Slider
                value={[masterVolume]}
                onValueChange={(value) => setMasterVolume(value[0])}
                max={100}
                step={1}
                data-testid="slider-master-volume"
              />
            </div>
            <span className="text-lg text-gray-600 dark:text-gray-400 font-mono w-16 pl-2">
              {masterVolume}%
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        {/* Noise Selection */}
        <div className="flex-1 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {sounds &&
              sounds.map((sound) => {
                const selected = isSoundSelected(sound.id);
                return (
                  <button
                    key={sound.id}
                    onClick={() => toggleSoundSelection(sound.id)}
                    data-testid={`button-select-${sound.id}`}
                    className={`group relative overflow-hidden rounded-xl p-5 text-center transition-all duration-300 transform hover:scale-105 ${
                      selected
                        ? "bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/20 border-2 border-primary-400 shadow-lg shadow-primary-200/50 dark:shadow-primary-900/30"
                        : "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-750 border-2 border-gray-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md"
                    }`}
                  >
                    {/* Background glow effect for selected state */}
                    {selected && (
                      <div 
                        className="absolute inset-0 opacity-20 rounded-xl blur-sm"
                        style={{ backgroundColor: sound.color }}
                      />
                    )}
                    
                    {/* Icon container */}
                    <div className="relative mb-3 flex justify-center">
                      <div className={`p-2 rounded-lg transition-all duration-300 ${
                        selected 
                          ? "bg-white/60 dark:bg-gray-800/60 shadow-sm" 
                          : "group-hover:bg-white/80 dark:group-hover:bg-gray-600/60"
                      }`}>
                        <i
                          className={`${sound.icon} text-2xl transition-all duration-300`}
                          style={{ 
                            color: selected ? sound.color : "#6b7280",
                            filter: selected ? "brightness(1.1) saturate(1.2)" : "none"
                          }}
                        />
                      </div>
                    </div>
                    
                    {/* Text label */}
                    <p
                      className={`relative text-sm font-semibold transition-all duration-300 ${
                        selected
                          ? "text-gray-800 dark:text-white"
                          : "text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-white"
                      }`}
                    >
                      {sound.name}
                    </p>

                    {/* Selection indicator */}
                    {selected && (
                      <div className="absolute top-2 right-2">
                        <div 
                          className="w-3 h-3 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: sound.color }}
                        />
                      </div>
                    )}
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
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-primary-500 hover:bg-primary-600 text-white"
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