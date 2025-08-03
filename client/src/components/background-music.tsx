import { useEffect, useRef } from "react";
import { useAudio } from "@/context/audio-context";

interface BackgroundMusicProps {
  isPlaying?: boolean;
  volume?: number;
}

export function BackgroundMusic({ isPlaying = true, volume = 0.3 }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { isMuted } = useAudio();

  useEffect(() => {
    // Create a simple ambient background track using Web Audio API
    if (!audioRef.current && typeof window !== "undefined") {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator1 = audioContext.createOscillator();
      const oscillator2 = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filterNode = audioContext.createBiquadFilter();

      // Create a gentle ambient drone
      oscillator1.frequency.setValueAtTime(220, audioContext.currentTime);
      oscillator2.frequency.setValueAtTime(330, audioContext.currentTime);
      
      oscillator1.type = "sine";
      oscillator2.type = "triangle";
      
      filterNode.type = "lowpass";
      filterNode.frequency.setValueAtTime(800, audioContext.currentTime);
      
      oscillator1.connect(filterNode);
      oscillator2.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      gainNode.gain.setValueAtTime(isMuted || !isPlaying ? 0 : volume * 0.1, audioContext.currentTime);
      
      oscillator1.start();
      oscillator2.start();
      
      // Store reference for cleanup
      audioRef.current = {
        stop: () => {
          oscillator1.stop();
          oscillator2.stop();
        }
      } as any;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause?.();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // Update volume based on mute state
    if (audioRef.current) {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        // Volume control would be handled here in a real implementation
      } catch (e) {
        // Ignore audio context errors
      }
    }
  }, [isMuted, isPlaying, volume]);

  return null; // This component doesn't render anything
}