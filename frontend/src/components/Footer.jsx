import { Link } from 'react-router-dom';


export default function Footer() {
  return (
    <footer className="floaty-glass-panel mt-auto w-[calc(100%-40px)] mx-5 mb-5 p-6 flex flex-wrap justify-between items-center gap-4 rounded-2xl">
      
      {/* Brand & Copyright */}
      <div>
        <div className="font-extrabold text-[1.1rem]">ColorCopium</div>
        <p className="text-xs text-[--text-secondary] mt-1">
          © {new Date().getFullYear()} The Tantrum Project. All rights reserved.
        </p>
      </div>

      {/* Footer Links */}
      <div className="flex gap-6 text-sm font-bold text-[--text-secondary]">
        <Link to="/saved" className="transition-colors hover:text-[--text-primary]">
          Saved
        </Link>
        <Link to="/extractor" className="transition-colors hover:text-[--text-primary]">
          Extractor
        </Link>
        <a 
          href="https://github.com/calistarlene/colorcopium" 
          target="_blank" 
          rel="noopener noreferrer"
          className="transition-colors hover:text-[--text-primary]"
        >
          GitHub
        </a>
      </div>

    </footer>
  );
}