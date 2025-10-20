import Link from 'next/link';
import Image from 'next/image';
import { gamesData } from '../data.js';

interface Game {
  id: number;
  slug: string;
  title: string;
  year: number;
  description: string;
  image: string;
}

const typedGamesData: Game[] = gamesData;

export default function GamesPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-blue-900 mb-8 text-center">Our Legendary Games</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {typedGamesData.map((game) => (
          <Link href={`/games/${game.slug}`} key={game.id}>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer">
              <div className="relative h-48 w-full">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill={true}
                  style={{objectFit: "cover"}}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-blue-800">{game.title}</h2>
                <p className="text-gray-600 mt-1">Released: {game.year}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}