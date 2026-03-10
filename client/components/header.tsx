import Link from 'next/link';

const Header = () => {
  return (
    <header className="flex justify-between items-center p-6 bg-white border-b border-gray-200">
      <div className="text-xl font-bold tracking-tight text-indigo-600">
        <Link href="/">METRONOME</Link>
      </div>
      
      <nav className="flex gap-6 font-medium text-gray-600">
        <Link href="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <Link href="/songs" className="hover:text-black transition-colors">
          Songs
        </Link>
      </nav>
    </header>
  );
};

export default Header;