"use client"; // This interactive component requires client-side execution
import { useState, useEffect, useRef, useCallback } from "react";

export const useMetronome = (initialBpm: number = 120) => {
  const [bpm, setBpm] = useState(initialBpm);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);

  const audioContext = useRef<AudioContext | null>(null);
  const intervalId = useRef<NodeJS.Timeout | null>(null);
  const beatRef = useRef(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioContext.current = new (
        window.AudioContext || (window as any).webkitAudioContext
      )();
    }
    return () => {
      audioContext.current?.close();
    };
  }, []);

  const playClick = useCallback((beatNumber: number) => {
    if (!audioContext.current) return;
    if (audioContext.current.state === "suspended")
      audioContext.current.resume();

    const osc = audioContext.current.createOscillator();
    const envelope = audioContext.current.createGain();

    // Directly use the number passed to the function
    osc.frequency.value = beatNumber === 0 ? 1000 : 800;

    envelope.gain.value = 1;
    envelope.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.current.currentTime + 0.1,
    );

    osc.connect(envelope);
    envelope.connect(audioContext.current.destination);

    osc.start();
    osc.stop(audioContext.current.currentTime + 0.1);
  }, []);

  const toggleStart = () => {
    if (!isPlaying) {
      beatRef.current = 0;
      setCurrentBeat(0);
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (isPlaying) {
      beatRef.current = 0;
      setCurrentBeat(0);
      playClick(0);

      intervalId.current = setInterval(
        () => {
          const nextBeat = (beatRef.current + 1) % 4;

          playClick(nextBeat);
          setCurrentBeat(nextBeat);

          beatRef.current = nextBeat;
        },
        (60 / bpm) * 1000,
      );
    }

    return () => {
      if (intervalId.current) clearInterval(intervalId.current);
    };
  }, [bpm, isPlaying, playClick]);

  return { bpm, setBpm, isPlaying, toggleStart, currentBeat };
};
