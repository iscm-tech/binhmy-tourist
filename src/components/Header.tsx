import { User, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="docked full-width top-0 z-50 bg-surface-container-lowest backdrop-blur-md shadow-sm sticky border-b border-outline">
      <div className="flex justify-between items-center w-full px-8 py-4">
        <div className="font-headline text-2xl font-black text-primary tracking-tight">
          BinhMy TourMap
        </div>
        <nav className="hidden md:flex gap-8">
          <Link to="/" className={`font-headline text-lg font-bold transition-colors ${isActive('/') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>
            Khám phá
          </Link>
          <Link to="/planner" className={`font-headline text-lg font-bold transition-colors ${isActive('/planner') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>
            Lịch trình
          </Link>
          <Link to="/dashboard" className={`font-headline text-lg font-bold transition-colors ${isActive('/dashboard') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>
            Quy hoạch
          </Link>
          <Link to="/heritage" className={`font-headline text-lg font-bold transition-colors ${isActive('/heritage') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>
            Di sản
          </Link>
        </nav>
        <div className="flex gap-4 items-center">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <User className="w-6 h-6" />
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
