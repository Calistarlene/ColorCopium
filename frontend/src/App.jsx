import Layout from './components/Layout';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <Layout navVariant="top-bar">
      <div style={{
        display: 'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center',
        gap: '1rem',
        padding: '3rem 2rem',
        minHeight: '80vh',
      }}>
        <div className="floaty-glass-panel" style={{
          padding: '3rem',
          textAlign: 'center',
          width: '90vw',
          backdropFilter: 'blur(16px)'
        }}>
          <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>ColorCopium</h1>
          <p style={{fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '2rem'}}>
            This is a tantrum project that is giving ADHD and too much free will.
          </p>
        </div>

        <div className="floaty-glass-panel" style={{ 
          padding: '2rem', 
          maxWidth: '600px', 
          width: '100%',
          textAlign: 'left' 
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Project Musings</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            {/* Yap your heart out here later */}
            [ Insert your stream of consciousness, project background, or random rants here. 
                This section will automatically expand as you add more content. ]
          </p>
        </div>

      </div>

      <div className="feature-split-layout">
        
        {/* Left Column: The Yap & CTA */}
        <div className="feature-text-col">
          <h4 style={{ 
            textTransform: 'uppercase', 
            letterSpacing: '2px', 
            color: 'var(--text-secondary)', 
            fontSize: '0.9rem',
            fontWeight: '800'
          }}>
            What is ColorCopium
          </h4>
          <h1 style={{ fontSize: '3rem', margin: '1rem 0', lineHeight: '1.2' }}>
            Extract your colors so easy and safely
          </h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '2rem' }}>
            This is a tantrum project that is giving ADHD and too much free will. 
            We disrupt the digital art market by replacing tedious manual sampling 
            with a single-step extraction and personal color analysis system.
          </p>
          <a href="/extractor" className="floaty-glass-panel" style={{ 
            padding: '1rem 2rem', 
            textDecoration: 'none',
            display: 'inline-block',
            fontWeight: 'bold'
          }}>
            Try the Extractor
          </a>
        </div>

        {/* Right Column: Staggered Hexagon Grid */}
        <div className="feature-grid-col">
          
          {/* First Column of Hexagons (Staggered Down) */}
          <div className="hex-column staggered">
            <div className="floaty-glass-panel hex-card">
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎨</div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Image Extractor</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Isolate skins, hair, and tones instantly from any uploaded image.
              </p>
            </div>
            
            <div className="floaty-glass-panel hex-card">
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✨</div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Personal Analysis</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Match your extracted vectors against harmonious color palettes.
              </p>
            </div>
          </div>

          {/* Second Column of Hexagons (Centered) */}
          <div className="hex-column">
            <div className="floaty-glass-panel hex-card">
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💾</div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Save Time</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Keep all your generated hex codes archived in your digital studio.
              </p>
            </div>
          </div>

        </div>
      </div>
      <Footer/>
    </Layout>
  )
}    

export default App;