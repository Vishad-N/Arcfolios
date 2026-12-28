import FootArt from './gen/FootArt';

export default function Footer() {
  return (
    <footer className="foot tone-char">
      <FootArt />
      <div className="wrap foot-grid">
        <div>
          <p>ArcFolios | GOAL: Greater Organizational Alignment.</p>
          <p>Built by</p>
          {/* logo file taken from soothsayeranalytics.com */}
          <a className="builder" href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">
            <img src="/assets/soothsayer-logo.webp" width="660" height="178" alt="Soothsayer Analytics" loading="lazy" />
          </a>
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
          <a href="mailto:info@soothsayeranalytics.com">Contact: info@<wbr />soothsayeranalytics.com</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="https://www.linkedin.com/company/soothsayer-analytics/" target="_blank" rel="noopener">LinkedIn</a>
        </nav>
      </div>
      <p className="wrap legal">© 2026 Soothsayer Analytics. All rights reserved.</p>
    </footer>
  );
}
