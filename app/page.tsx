import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-extrabold text-blue-900 mb-4">Welcome to SEGA</h1>
      <p className="text-lg text-gray-700 mb-8">
        Creating innovative and unforgettable gaming experiences for over 60 years.
      </p>
      <div className="relative inline-block w-full max-w-4xl h-96 mx-auto rounded-lg shadow-xl overflow-hidden">
        <Image
          src="/games/likeadragon.jpg"
          alt="Kasuga Ichiban and Kazuma Kiryu from Like a Dragon"
          fill={true}
          style={{ objectFit: 'cover' }}
          priority
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4">
          <h2 className="text-3xl font-bold mb-4">Explore Our Legacy</h2>
          <p className="mb-6 max-w-md">From arcade classics to modern masterpieces, discover the worlds we&apos;ve built.</p>
          <Link href="/games" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105">
            See Our Games
          </Link>
        </div>
      </div>
    </div>
  );
}