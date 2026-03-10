"use client"; // This interactive component requires client-side execution
import Metronome from "@/components/metronome"; // Assume your metronome code is here
import SongsList from "@/components/songList"; // Make sure you've destructured setBpm
import { useMetronome } from "@/hooks/useMetronome";

export default function HomePage() {
  const { setBpm } = useMetronome();

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-stretch h-[calc(100vh-80px)] overflow-hidden px-6">
      {/* 1. LEFT SPACER (Keeps metronome centered) */}
      <div className="hidden lg:block lg:w-96" />

      {/* 2. CENTER: The Metronome */}
      <div className="flex-1 flex justify-center items-center">
        <div className="w-full max-w-md">
          <Metronome />
        </div>
      </div>

      {/* 3. RIGHT SIDE: Full Height Scrollable List */}
      <div className="w-full lg:w-96 py-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl h-full flex flex-col">
          <h2 className="text-xl font-bold mb-4 text-white">Quick Select</h2>

          {/* This div now grows to fill the remaining vertical space */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar text-white">
            <SongsList onSelectSong={(newBpm) => setBpm(newBpm)} />
            {/* Your <SongsList songs={songsData} /> goes here */}
          </div>
        </div>
      </div>
    </div>
  );
}
