import Layout from '../components/Layout';
import Footer from '../components/Footer';


export default function LandingPage() {
  return (
    <Layout navVariant="top-bar">
      <div className="flex flex-col items-center justify-center gap-4 py-12 px-8 min-h-[80vh]">
        
        <div className="floaty-glass-panel p-12 text-center w-[90vw] backdrop-blur-lg">
            <h1 className="text-[2.5rem] font-bold mb-4">ColorCopium</h1>
            <p className="text-base text-[--text-secondary] mb-8">
                This is a tantrum project that is giving ADHD and too much free will.
            </p>
        </div>

        <div className="floaty-glass-panel p-8 max-w-[80vw] w-full text-left">
          <h2 className="text-[1.5rem] font-bold mb-4">Project Musings</h2>
          <p className="text-[--text-secondary] leading-[1.6]">
            {/* Yap your heart out here later */}
            [ Insert your stream of consciousness, project background, or random rants here. 
                This section will automatically expand as you add more content. ]
          </p>
        </div>

      </div>

      <div className="feature-split-layout">
        
        {/* Left Column: The Yap & CTA */}
        <div className="feature-text-col text-left">
          <h4 className="uppercase tracking-[2px] text-[--text-secondary] text-[0.9rem] font-extrabold">
            What is ColorCopium
          </h4>
          <h1 className="text-[3rem] my-4 leading-[1.2] font-bold">
            Extract your colors so easy and safely
          </h1>
          <p className="text-[--text-secondary] leading-[1.7] text-[1.1rem] mb-8">
            This is a tantrum project that is giving ADHD and too much free will. 
            We disrupt the digital art market by replacing tedious manual sampling 
            with a single-step extraction and personal color analysis system.
          </p>
          <a className="floaty-glass-panel py-4 px-8 no-underline inline-block font-bold transition-transform hover:scale-[1.02]">
            Try the Extractor
          </a>
        </div>

        {/* Right Column: Staggered Hexagon Grid */}
        <div className="feature-grid-col">
          
          {/* First Column of Hexagons (Staggered Down) */}
          <div className="hex-column staggered">
            <div className="floaty-glass-panel hex-card">
              <div className="text-[2rem] mb-2">🎨</div>
              <h3 className="text-[1.1rem] font-bold mb-2">Image Extractor</h3>
              <p className="text-[0.85rem] text-[--text-secondary]">
                Isolate skins, hair, and tones instantly from any uploaded image.
              </p>
            </div>
            
            <div className="floaty-glass-panel hex-card">
              <div className="text-[2rem] mb-2">✨</div>
              <h3 className="text-[1.1rem] font-bold mb-2">Personal Analysis</h3>
              <p className="text-[0.85rem] text-[--text-secondary]">
                Match your extracted vectors against harmonious color palettes.
              </p>
            </div>
          </div>

          {/* Second Column of Hexagons (Centered) */}
          <div className="hex-column">
            <div className="floaty-glass-panel hex-card">
              <div className="text-[2rem] mb-2">💾</div>
              <h3 className="text-[1.1rem] font-bold mb-2">Save Time</h3>
              <p className="text-[0.85rem] text-[--text-secondary]">
                Keep all your generated hex codes archived in your digital studio.
              </p>
            </div>
          </div>

        </div>
      </div>
      <Footer/>
    </Layout>
  );
}    