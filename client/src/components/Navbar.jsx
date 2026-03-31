import { Link } from 'react-router-dom';
import { Plane, MessageSquare, Heart } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Plane className="h-8 w-8 text-blue-600 group-hover:-translate-y-1 transition-transform" />
            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500 tracking-tight">Planora AI</span>
          </Link>
          <nav className="flex gap-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Planner</Link>
            <Link to="/chat" className="text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
              <MessageSquare className="h-4 w-4" /> Chat
            </Link>
            <Link to="/saved" className="text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
              <Heart className="h-4 w-4" /> Saved
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
