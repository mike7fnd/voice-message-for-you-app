'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export function CustomAudioPlayer({ audioUrl }: { audioUrl: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
        setDuration(audioRef.current.duration);
    }
  };
  
  const handlePlaybackEnd = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
  }

  const handleSliderChange = (value: number[]) => {
    if (audioRef.current && duration > 0) {
        const newTime = (value[0] / 100) * duration;
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    }
  };
  
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('ended', handlePlaybackEnd);

      // When the source changes, we want to load the new audio.
      audio.load();

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('ended', handlePlaybackEnd);
      };
    }
  }, [audioUrl]);
  
  useEffect(() => {
    // Reset state when audioUrl changes
    setIsPlaying(false);
    setDuration(0);
    setCurrentTime(0);
    if(audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  }, [audioUrl]);

  return (
    <div className="w-full p-4 bg-card border rounded-lg flex items-center gap-4">
        <audio ref={audioRef} src={audioUrl} preload="metadata"></audio>
        <Button onClick={togglePlayPause} size="icon" className="rounded-full h-12 w-12 flex-shrink-0">
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
        </Button>
        <div className="w-full flex items-center gap-3">
            <span className="text-sm font-mono w-12 text-center">{formatTime(currentTime)}</span>
            <Slider
                value={[progress]}
                max={100}
                step={0.1}
                onValueChange={handleSliderChange}
                aria-label="Audio progress"
            />
            <span className="text-sm font-mono w-12 text-center">{formatTime(duration)}</span>
        </div>
    </div>
  );
}
