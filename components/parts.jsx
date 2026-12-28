import DemoShapes from './gen/DemoShapes';
import { Sec } from './Page';

/** @param {{ tr?: string, bl?: string, side?: string, at?: string }} props */
export function BgArt({ tr, bl, side, at = 'sr' }) {
  return (
    <div className="bg-art" aria-hidden="true">
      {tr && <svg className="bg-band bg-tr" viewBox="0 0 340 110"><use href={`#bg-${tr}`} /></svg>}
      {bl && <svg className="bg-band bg-bl" viewBox="0 0 340 110"><use href={`#bg-${bl}`} /></svg>}
      {side && <svg className={`bg-side bg-${at}`} viewBox="0 0 160 420"><use href={`#bg-side-${side}`} /></svg>}
    </div>
  );
}

export function Proof() {
  return (
    <p className="proof">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ico"><path d="M4 12.5l5 5L20 6.5" /></svg>
      In use for idea intake at a global industrial manufacturer since April 2026
    </p>
  );
}

/**
 * `tone` is not used here: Page reads it from the element to draw the dividers.
 * @param {{ tone?: string, eyebrow: string, title: string, sub: string, how?: boolean, proof?: boolean }} props
 */
export function PageHero({ eyebrow, title, sub, how, proof }) {
  return (
    <Sec tone="paper" className="page-hero" art={<BgArt tr="folder" side="blocks" />}>
      <div className="wrap">
        <p className="label">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{sub}</p>
        <div className="actions">
          <a className="btn btn-primary" href="/book-a-demo">Book a demo</a>
          {how && <a className="btn btn-ghost" href="/how-it-works">See how it works</a>}
        </div>
        {proof && <Proof />}
      </div>
    </Sec>
  );
}

// closing call to action: at the foot of every page except Book a demo
// `tone` is read by Page, as above
export function CtaBand(/** @type {{ tone?: string }} */ _) {
  return (
    <Sec tone="crim" id="demo" className="cta" aria-labelledby="h-demo" art={<><BgArt bl="page" /><DemoShapes /></>}>
      <div className="wrap head head-mid">
        <p>Now imagine this with your own ideas, documents and strategy.</p>
        <h2 id="h-demo">Send us one idea. See the case ArcFolios builds.</h2>
        <a className="btn btn-primary" href="/book-a-demo">Book a demo</a>
      </div>
    </Sec>
  );
}

export function Legend() {
  return (
    <ul className="legend">
      <li><i />Available today</li>
      <li><i className="key" />Key outputs</li>
      <li><i className="road" />On the roadmap</li>
    </ul>
  );
}
