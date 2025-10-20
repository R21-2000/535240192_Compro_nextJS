import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="bg-blue-900 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link href="/" className="flex items-center space-x-3">
          <Image src="/sega-logo.png" alt="SEGA Logo" width={100} height={40} />
        </Link>
        <nav className="space-x-6">
          <Link href="/" className="hover:text-blue-300 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-blue-300 transition-colors">About</Link>
          <Link href="/games" className="hover:text-blue-300 transition-colors">Games</Link>
        </nav>
      </div>
    </header>
  );
}