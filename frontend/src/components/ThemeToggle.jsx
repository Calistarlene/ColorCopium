// frontend/src/components/ThemeToggle.jsx
import { useEffect, useState } from 'react';
import '../ThemeToggle.css';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.body.className = isDark ? 'theme-dark' : 'theme-light';
  }, [isDark]);

  return (
    <label className="switch">
      <input type="checkbox" checked={isDark} onChange={() => setIsDark(!isDark)} />
      <span className="slider"></span>
    </label>
  );
}