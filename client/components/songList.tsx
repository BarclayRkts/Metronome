"use client";

import { useEffect, useState } from "react";
import { db } from "@/db/firebase"; // Adjust this path to your firebase config
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

interface Song {
  id: string;
  title: string;
  artist: string;
  bpm: number;
}

interface SongsListProps {
  onSelectSong: (bpm: number) => void;
}

export default function SongsList({ onSelectSong }: SongsListProps) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Reference your 'songs' collection
    const q = query(collection(db, "songs"), orderBy("title", "asc"));

    // 2. Listen for real-time updates
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const songsArray = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Song[];

      setSongs(songsArray);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading)
    return (
      <div className="text-zinc-500 animate-pulse">Loading library...</div>
    );

  return (
    <div className="space-y-2">
      {songs.map((song) => (
        <button
          key={song.id}
          onClick={() => onSelectSong(song.bpm)}
          className="w-full text-left p-3 rounded-xl bg-zinc-800/50 hover:bg-purple-900/30 border border-transparent hover:border-purple-500/50 transition-all group"
        >
          <div className="font-medium text-zinc-100 group-hover:text-white">
            {song.title}
          </div>
          <div className="text-xs text-zinc-500 flex justify-between items-center mt-1">
            <span>{song.artist}</span>
            <span className="font-mono bg-zinc-950 px-2 py-0.5 rounded text-purple-400">
              {song.bpm} BPM
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
