import { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

interface HeaderProps {
  onAdminClick: () => void;
}

const Header = ({ onAdminClick }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleBookSession = () => {
    window.open(import.meta.env.VITE_GOOGLE_FORM_URL, '_blank');
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 rounded-full p-2">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Venkatesh Sappagaddi</h1>
              <p className="text-xs text-gray-600">Certified Psychologist</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              About
            </a>
            <a href="#services" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              Services
            </a>
            <button
              onClick={handleBookSession}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300"
            >
              Book Session
            </button>
            <button
              onClick={onAdminClick}
              className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
            >
              Admin
            </button>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-4">
            <a
              href="#about"
              className="block text-gray-700 hover:text-orange-500 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#services"
              className="block text-gray-700 hover:text-orange-500 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <button
              onClick={() => {
                handleBookSession();
                setIsOpen(false);
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300"
            >
              Book Session
            </button>
            <button
              onClick={() => {
                onAdminClick();
                setIsOpen(false);
              }}
              className="w-full text-gray-500 hover:text-gray-700 text-sm transition-colors"
            >
              Admin Login
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
