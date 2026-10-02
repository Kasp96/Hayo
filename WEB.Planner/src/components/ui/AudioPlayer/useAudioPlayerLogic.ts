import { useEffect, useRef, useState } from "react";

export const useAudioPlayerLogic = (
  src: string | undefined,
  isActive: boolean,
  maxBars = 28,
) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const waveformRef = useRef(
    Array.from({ length: maxBars }, () => Math.random() * 100),
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [numBars, setNumBars] = useState(maxBars);

  useEffect(() => {
    const updateBars = () => {
      const containerWidth = window.innerWidth;
      const barWidth = 3;
      const gap = 2;

      const barsThatFit = Math.floor(containerWidth / (barWidth + gap));
      setNumBars(Math.min(barsThatFit, maxBars));
    };

    updateBars();
    window.addEventListener("resize", updateBars);
    return () => window.removeEventListener("resize", updateBars);
  }, [maxBars]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isActive) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isActive]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const barsToRender = waveformRef.current.slice(0, numBars);

  return {
    audioRef,
    waveformRef,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    barsToRender,
  };
};
