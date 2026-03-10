'use client'; // This interactive component requires client-side execution

import { useMetronome } from '@/hooks/useMetronome';

export default function Metronome() {
  const { bpm, setBpm, isPlaying, toggleStart, currentBeat } = useMetronome();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-charcoal text-white rounded-lg p-10">
      {/* <h1 className="text-4xl font-extrabold mb-10 tracking-tight text-nowrap">
        Metronome Dashboard
      </h1> */}

      <div className="flex flex-col items-center gap-6 p-8 bg-zinc-900 border border-zinc-700 rounded-3xl shadow-2xl items-baseline justify-center w-full">
        <div className="text-8xl font-black bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent text-nowrap">
          {bpm} {""}
          <span className="text-4xl font-normal text-white/50">BPM</span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setBpm((b) => Math.max(40, b - 1))}
            className="p-4 bg-zinc-700 hover:bg-zinc-600 rounded-full font-black text-2xl"
          >
            -
          </button>
          <button
            onClick={() => setBpm((b) => Math.min(240, b + 1))}
            className="p-4 bg-zinc-700 hover:bg-zinc-600 rounded-full font-black text-2xl"
          >
            +
          </button>
        </div>

        <div className="flex flex-col items-center w-full max-w-md gap-4">
          <input
            type="range"
            min="40"
            max="240"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />

          <div className="flex justify-between w-full text-xs text-zinc-500 font-mono">
            <span>40 BPM</span>
            <span>140 BPM</span>
            <span>240 BPM</span>
          </div>
        </div>

        {/* 1. Visual Beat Indicators (Dots) */}
        <div className="flex gap-4 mb-4">
          {[0, 1, 2, 3].map((dot) => (
            <div
              key={dot}
              className={`w-4 h-4 rounded-full transition-all duration-100 ${
                currentBeat === dot && isPlaying
                  ? "bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] scale-125"
                  : "bg-zinc-700"
              } ${dot === 0 && isPlaying && currentBeat === 0 ? "bg-blue-400" : ""}`}
            />
          ))}
        </div>

        <button
          onClick={toggleStart}
          className="w-full px-12 py-5 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-xl uppercase tracking-widest transition"
        >
          {isPlaying ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
}