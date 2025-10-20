"use client"; // Komponen ini harus berjalan di client

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { gamesData } from '../../data.js';
import Link from 'next/link';

interface Game {
  id: number;
  slug: string;
  title: string;
  year: number;
  description: string;
  image: string;
}

export default function GameDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [game, setGame] = useState<Game | null>(null);

  useEffect(() => {
    if (slug) {
      const foundGame = gamesData.find((g) => g.slug === slug);
      setGame(foundGame || null);
    }
  }, [slug]); 

  if (!game) {
    return (
        <div className="text-center p-10">
            <h1 className="text-2xl font-bold">Loading Game...</h1>
        </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="relative w-full h-96 rounded-lg overflow-hidden">
          <Image
            src={game.image}
            alt={game.title}
            fill={true}
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        <div>
          <h1 className="text-5xl font-extrabold text-blue-900">{game.title}</h1>
          <p className="text-xl text-gray-500 mt-2 mb-6">Release Year: {game.year}</p>
          <p className="text-lg text-gray-700 leading-relaxed">
            {game.description}
          </p>
          <Link href="/games" className="mt-8 inline-block text-blue-600 hover:underline">
            &larr; Back to all games
          </Link>
        </div>
      </div>
    </div>
  );
}