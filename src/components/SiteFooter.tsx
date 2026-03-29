// =============================================================================
// SITE FOOTER - 4-column footer with links, social, copyright
// =============================================================================

export default function SiteFooter() {

  const columns = [
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Press', 'Blog', 'Investors'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'Community', 'Status', 'Accessibility'],
    },
    {
      title: 'Legal',
      links: ['Terms of Use', 'Privacy Policy', 'Cookie Policy', 'DMCA', 'Licenses'],
    },
  ];

  const socials = [
    { label: '𝕏', title: 'Twitter/X' },
    { label: 'in', title: 'Instagram' },
    { label: 'fb', title: 'Facebook' },
    { label: '▶', title: 'YouTube' },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Brand column */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-text" style={{ fontSize: '1.3rem' }}>CineStream</span>
            <span className="logo-badge" style={{ fontSize: '0.55rem', padding: '2px 6px' }}>PRO</span>
          </div>
          <p className="footer-tagline">
            Stream movies and TV shows from all your favourite platforms, all in one place.
          </p>
          <div className="footer-social">
            {socials.map(s => (
              <button key={s.title} className="social-btn" title={s.title} aria-label={s.title}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {columns.map(col => (
          <div key={col.title}>
            <div className="footer-col-title">{col.title}</div>
            <div className="footer-links">
              {col.links.map(link => (
                <button key={link} className="footer-link">{link}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-copy">
          CineHD.cc is a top free streaming website. Media is hosted on third-party services.
        </div>
        <div className="footer-badges">
          <span className="footer-badge">HD</span>
          <span className="footer-badge">4K</span>
          <span className="footer-badge">Dolby</span>
          <span className="footer-badge">HDR</span>
        </div>
      </div>
      <div className="footer-copy" style={{ marginTop: '10px', textAlign: 'center' }}>
        © {new Date().getFullYear()} CineStream Pro. All rights reserved.
      </div>
    </footer>
  );
}
