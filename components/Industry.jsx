import Page, { Sec } from './Page';
import { BgArt, PageHero, CtaBand } from './parts';

/** @param {{ eyebrow: string, title: string, sub: string, proof?: boolean, Reads: import('react').ComponentType, Ideas: import('react').ComponentType, Journey: import('react').ComponentType, ready: string }} props */
export default function Industry({ eyebrow, title, sub, proof, Reads, Ideas, Journey, ready }) {
  return (
    <Page>
      <PageHero tone="paper" eyebrow={eyebrow} title={title} sub={sub} proof={proof} how />

      <Sec tone="white" className="industry" aria-labelledby="h-reads" art={<BgArt tr="page" bl="folder" />}>
        <div className="wrap">
          <div className="head head-mid">
            <h2 id="h-reads">How ArcFolios reads your organization.</h2>
            <p>The same four guided steps and three checks for every organization, configured to its own documents, strategy and reviewers.</p>
          </div>
          <Reads />
        </div>
      </Sec>

      <Sec tone="paper" className="industry" aria-labelledby="h-ideas">
        <div className="wrap">
          <div className="head head-mid">
            <h2 id="h-ideas">Example ideas.</h2>
            <p>Illustrative examples. Names, documents and findings are hypothetical.</p>
          </div>
          <Ideas />
        </div>
      </Sec>

      <Sec tone="white" id="example" className="industry" aria-label="Worked example" art={<BgArt tr="blocks" bl="net" />}>
        <div className="wrap"><Journey /></div>
      </Sec>

      <Sec tone="char" aria-labelledby="h-ready" art={<BgArt tr="net" bl="blocks" />}>
        <div className="wrap head head-mid ready">
          <h2 id="h-ready">{ready}</h2>
          <p>Choosing the industry in the admin portal fills in the departments ArcFolios already knows for it. Your administrator adds your business units, priorities, pillars, P&amp;L lines and branding, with no code.</p>
          <p className="more"><a href="/platform">See the platform</a></p>
        </div>
      </Sec>

      <CtaBand tone="crim" />
    </Page>
  );
}
