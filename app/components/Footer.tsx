export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12 py-6">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} SEGA Corporation. All rights reserved.</p>
        <p className="text-sm text-gray-400 mt-2">This is a fictional website for demonstration purposes.</p>
      </div>
    </footer>
  );
}