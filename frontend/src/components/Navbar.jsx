import {useState, useEffect} from 'react';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo.png';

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
            <nav className = "floaty-glass-panel" style = {{
                position: 'fixed',
                top: '20px',
                left: '20px',
                right: '20px',
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 100
            }}>
                <div style={{ display: 'flex', alignItems: 'center', flexShrink: '0'}}>
                    <img src={logo} alt="Logo" style={{ width: '50px', height: '50px', flexShrink: '0', objectFit:'contain'}} />
                    <span style={{ fontWeight: '700', fontSize: '1.25rem' }}>ColorCopium</span>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                    <a href="#">Generate</a>
                    <a href="#">Hall of Colors</a>
                    <a href="#">Lab</a>
                    <a href="#">PCA</a>
                    <a href="#">Archive</a>
                    <ThemeToggle/>
                </div>
            </nav>
        )
    }
    if(activeVariant === 'sidebar'){
        return (
            <>
            <button onClick={()=> setIsOpen(!isOpen)}
                className="floaty-glass-panel"
                style={{
                    position: 'fixed',
                    top: '20px',
                    left: '20px',
                    padding: '0.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 101,
                }}>
                    <img src={logo} alt="Logo" style={{ width: '50px', height: '50px', flexShrink: '0', objectFit:'contain'}} />

            </button>

            <div className={`sidebar ${isOpen ? 'open' : ''}`} style={{
                position: 'fixed', top: 0, left: isOpen ? 0 : '-300px',
                width: '300px', height: '100%', background: 'var(--bg-surface)',
                zIndex: 200, padding: '2rem', transition: 'left 0.4s ease',
                borderRight: '1px solid var(--border-subtle)', backdropFilter: 'blur(10px)'
                }}>
    
                <button onClick={() => setIsOpen(false)} style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
                  ✕
                </button>
        
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center'}}>
                    <a href="#">Generate</a>
                    <a href="#">Hall of Colors</a>
                    <a href="#">Lab</a>
                    <a href="#">PCA</a>
                    <a href="#">Archive</a>
                    <ThemeToggle/>
                </div>
            </div>    
            </>
        )
    }
}
    