import {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo.png';
import { CloseIcon } from './reusable/Icons.jsx';

export default function Navbar( {variant = 'top-bar'}) {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
    const activeVariant = isMobile ? 'sidebar' : variant;

    if(activeVariant === 'top-bar'){
        return (
            <nav className = "floaty-glass-panel fixed top-5 left-5 right-5 py-4 px-8 flex justify-between items-center z-100">
                <Link to="/" className="flex items-center shrink-0 gap-3 text-inherit no-underline">
                    <img 
                      src={logo} 
                      alt="ColorCopium Logo" 
                      className="w-15 h-15 shrink-0 object-contain" 
                    />
                    <span className="font-bold text-xl tracking-tight">ColorCopium</span>
                </Link>
                
                <div className="flex gap-6 items-center font-medium text-[--text-secondary]">
                    <Link to="/extractor" className="transition-colors hover:text-[--text-primary]">Generate</Link>
                    <Link to="/hall" className="transition-colors hover:text-[--text-primary]">Hall of Colors</Link>
                    <Link to="/lab" className="transition-colors hover:text-[--text-primary]">Lab</Link>
                    <Link to="/analysis" className="transition-colors hover:text-[--text-primary]">PCA</Link>
                    <Link to="/saved" className="transition-colors hover:text-[--text-primary]">Archive</Link>
                    <div className="ml-2">
                      <ThemeToggle />
                    </div>
                </div>
            </nav>
        )
    }
    if (activeVariant === 'sidebar') {
    return (
      <>
        {/* Trigger Button - Corrected z-index to a valid arbitrary value */}
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Sidebar"
          className={`floaty-glass-panel fixed top-5 left-5 p-2 flex flex-col items-center justify-center z-[101] transition-opacity duration-300 ${
            isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <img src={logo} alt="Logo" className="w-[60px] h-[60px] shrink-0 object-contain" />
        </button>

        {/* Sidebar Panel - Fixed width to [300px] and added the missing minus sign to -left-[300px] */}
        <div className={`flex flex-col fixed top-0 h-full w-[300px] bg-[var(--bg-surface)] z-[200] p-8 border-r border-[var(--border-subtle)] backdrop-blur-[10px] transition-[left] duration-300 ease-out 
          ${isOpen ? 'left-0' : '-left-[300px]'}`}>
    
          {/* Sidebar Header */}
          <div className="flex justify-between items-center mb-10 pb-4 border-b border-[var(--border-subtle)]">
            <span className="font-bold text-xl text-[var(--text-primary)] tracking-tight">ColorCopium</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[var(--text-primary)] transition-transform hover:scale-110 flex items-center justify-center w-10 h-10 rounded-full hover:bg-[var(--bg-hover)]"
              aria-label="Close menu"
            >
              <CloseIcon className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>
    
          {/* Menu Items */}
          <div className="flex flex-col gap-6 items-start font-semibold text-[var(--text-secondary)] pb-8 overflow-y-auto">
            <Link to="/extractor" onClick={() => setIsOpen(false)} className="transition-colors hover:text-[var(--text-primary)]">Generate</Link>
            <Link to="/hall" onClick={() => setIsOpen(false)} className="transition-colors hover:text-[var(--text-primary)]">Hall of Colors</Link>
            <Link to="/lab" onClick={() => setIsOpen(false)} className="transition-colors hover:text-[var(--text-primary)]">Lab</Link>
            <Link to="/analysis" onClick={() => setIsOpen(false)} className="transition-colors hover:text-[var(--text-primary)]">PCA</Link>
            <Link to="/saved" onClick={() => setIsOpen(false)} className="transition-colors hover:text-[var(--text-primary)]">Archive</Link>
            <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] w-full">
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Overlay */}
        {isOpen && (
          <div 
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/10 backdrop-blur-xs z-[150]"
          />
        )}    
      </>
    );
  }
}