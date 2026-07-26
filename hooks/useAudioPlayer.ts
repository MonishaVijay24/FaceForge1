"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useAudioPlayer(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "metadata";
    audioRef.current = audio;

    const ready = () => setIsReady(true);
    const ended = () => setIsPlaying(false);
    audio.addEventListener("canplaythrough", ready);
    audio.addEventListener("ended", ended);

    return () => {
      audio.pause();
      audio.removeEventListener("canplaythrough", ready);
      audio.removeEventListener("ended", ended);
      audioRef.current = null;
    };
  }, [src]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      await play();
      return;
    }

    audio.pause();
    setIsPlaying(false);
  }, []);

  return { isPlaying, isReady, play, toggle };
}
