// frontend/src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="floaty-glass-panel" style={{
      marginTop: 'auto', // Pushes the footer to the bottom of the flex container
      padding: '1.5rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      width: 'calc(100% - 40px)', // Accounts for 20px margin on each side
      margin: '4rem 20px 20px 20px',
      borderRadius: '16px'
    }}>
      
      {/* Brand & Copyright */}
      <div>
        <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>ColorCopium</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
          © {new Date().getFullYear()} The Tantrum Project. All rights reserved.
        </p>
      </div>

      {/* Footer Links */}
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
        <a href="/saved" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Saved</a>
        <a href="/extractor" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>Extractor</a>
        <a href="#" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>GitHub repo</a>
      </div>

    </footer>
  );
}