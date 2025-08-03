import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/context/audio-context";
import { Button } from "@/components/ui/button";

export function GlobalAudioControl() {
  const { isMuted, toggleMute } = useAudio();

  return (
    <div className="fixed top-4 right-4 z-50">
      <Button
        onClick={toggleMute}
        variant="outline"
        size="icon"
        className="bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border dark:border-gray-700"
      >
        {isMuted ? (
          <VolumeX className="h-5 w-5 text-gray-700 dark:text-gray-300" />
        ) : (
          <Volume2 className="h-5 w-5 text-gray-700 dark:text-gray-300" />
        )}
      </Button>
    </div>
  );
}
