// frontend/src/components/ThemeToggle.jsx
import { useEffect, useState } from 'react';
import { SunIcon, MoonIcon } from './reusable/Icons.jsx';



export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    return document.body.classList.contains('theme-dark');
  });

  useEffect(() => {
    if (isDark){
      document.body.classList.add('theme-dark');
      document.body.classList.remove('theme-light');
    } else {
      document.body.classList.add('theme-light');
      document.body.classList.remove('theme-dark');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      aria-label="Toggle studio theme"
      className="floaty-glass-panel relative w-14 h-8 rounded-full flex items-center p-1 cursor-pointer select-none border border-[--border-subtle]"
    >
      <div className="absolute inset-0 flex justify-between px-2 items-center text-xs opacity-40 pointer-events-none select-none">
        <SunIcon className="w-3.5 h-3.5 stroke-[2.5]" />
        <MoonIcon className="w-3.5 h-3.5 stroke-[2.5]" />
      </div>

      {/* The Animated Glass Sliding Orb */}
      <div
        className={`w-6 h-6 rounded-full bg-[--text-primary] shadow-md transition-all duration-300 ease-out ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      />
    </button>
  );
}