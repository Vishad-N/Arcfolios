import FootArt from './gen/FootArt';

export default function Footer() {
  return (
    <footer className="foot tone-char">
      <FootArt />
      <div className="wrap foot-grid">
        <div>
          <p>ArcFolios | GOAL: Greater Organizational Alignment.</p>
          {/* Soothsayer Analytics logo (blueprint A3) not supplied yet: text link until the file arrives */}
          <p>Built by <a href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">Soothsayer Analytics</a>.</p>
        </div>
        <nav aria-label="Product">
          <h2>Product</h2>
          <a href="/how-it-works">How it works</a>
          <a href="/portfolio-view">Portfolio View</a>
          <a href="/platform">Platform and security</a>
          <a href="/faq">FAQ</a>
        </nav>
        <nav aria-label="Industries">
          <h2>Industries</h2>
          <a href="/industries/manufacturing">Manufacturing</a>
          <a href="/industries/dealer-groups">Dealer groups</a>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <a href="/book-a-demo">Book a demo</a>
          <a href="mailto:info@soothsayeranalytics.com">Contact: info@soothsayeranalytics.com</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <span className="todo">LinkedIn (link to be supplied)</span>
        </nav>
      </div>
      <p className="wrap legal">© 2026 Soothsayer Analytics. All rights reserved.</p>
    </footer>
  );
}
