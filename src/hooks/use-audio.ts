'use client';
import { useState, useEffect, useCallback, useRef } from 'react';

export const useAudio = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    audioRef.current = new Audio();
    const audio = audioRef.current;

    const setAudioData = () => setDuration(audio.duration);
    const setAudioTime = () => setProgress((audio.currentTime / audio.duration) * 100 || 0);
    const handleAudioEnd = () => setIsPlaying(false);

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleAudioEnd);

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleAudioEnd);
      audio.pause();
    };
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (audio?.src) {
        audio.play().then(() => setIsPlaying(true)).catch(e => console.error("Audio play error:", e));
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const setAudioSrc = useCallback((src: string, autoPlay: boolean) => {
    const audio = audioRef.current;
    if (audio) {
      if (audio.src !== src) {
        audio.src = src;
        audio.load();
      }
      
      const onCanPlayThrough = () => {
        if (autoPlay) {
          play();
        }
        audio.removeEventListener('canplaythrough', onCanPlayThrough);
      };
      
      audio.addEventListener('canplaythrough', onCanPlayThrough);
    }
  }, [play]);

  const seek = useCallback((timePercentage: number) => {
    const audio = audioRef.current;
    if (audio && isFinite(audio.duration)) {
      audio.currentTime = (timePercentage / 100) * audio.duration;
      setProgress(timePercentage);
    }
  }, []);

  return { isPlaying, progress, duration, play, pause, seek, setAudioSrc };
};
