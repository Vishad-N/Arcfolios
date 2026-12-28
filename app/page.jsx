import MailPill from '@/components/MailPill';
import Page, { Sec } from '@/components/Page';
import { BgArt, Proof, CtaBand } from '@/components/parts';
import Flow from '@/components/Flow';
import FaqBoard from '@/components/FaqBoard';
import HeroArt from '@/components/gen/HeroArt';
import HeroStage from '@/components/gen/HeroStage';
import Ribbon from '@/components/gen/Ribbon';
import Pile from '@/components/gen/Pile';
import Quad from '@/components/gen/Quad';
import Lexicon from '@/components/gen/Lexicon';
import Roles from '@/components/gen/Roles';
import CubeRail from '@/components/gen/CubeRail';
import Board from '@/components/gen/Board';
import RfpCard from '@/components/gen/RfpCard';
import Trust from '@/components/gen/Trust';
import Relay from '@/components/gen/Relay';
import Origin from '@/components/gen/Origin';

export const metadata = {
  title: 'ArcFolios | GOAL: Greater Organizational Alignment',
  description: 'ArcFolios turns every employee idea into an evidence-backed case, checked against your own work, the market and your strategy, then gives leaders one ranked portfolio and RFP drafts for the best ideas.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      {/* decorative paper ribbon: a background layer painted by arc.js */}
      <canvas className="page-paper" aria-hidden="true" />
      <Page>
        <Sec tone="paper" className="hero" id="top" art={<HeroArt />}>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="label">ArcFolios | GOAL: Greater Organizational Alignment</p>
              <h1>Turn every employee idea into a <span className="swoosh">decision.</span></h1>
              <p className="lede">Each idea becomes an evidence-backed case. Together they become a ranked portfolio. The best become RFPs.</p>
              <p className="muted">ArcFolios checks every idea against your own documents, the outside market and your strategy, then puts them all in one portfolio for leaders to rank and decide on.</p>
              <div className="actions">
                <a className="btn btn-primary" href="/book-a-demo">Book a demo</a>
                <a className="btn btn-ghost" href="/how-it-works">See how it works</a>
              </div>
              <Proof />
            </div>
            <HeroStage />
          </div>
          <Ribbon />
        </Sec>

        <Sec tone="char" className="problem" aria-labelledby="h-problem" art={<BgArt tr="net" bl="blocks" side="net" at="sl" />}>
          <div className="wrap">
            <div className="head head-mid">
              <h2 id="h-problem"><span>Good ideas come from everywhere.</span> <span>Turning them into decisions takes time.</span></h2>
              <p>Ideas arrive through forms, email and meetings. Researching each one by hand is slow, so many wait or repeat work already done elsewhere, and leaders decide without seeing the whole picture.</p>
            </div>
            <Pile />
            <Quad />
          </div>
        </Sec>

        <Sec tone="white" id="how" aria-labelledby="h-how" art={<BgArt tr="page" bl="folder" side="blocks" />}>
          <div className="wrap">
            <div className="head head-mid">
              <h2 id="h-how">How ArcFolios works.</h2>
              <p>One idea becomes an evidence-backed case. Many ideas become a ranked portfolio. The best become RFPs.</p>
              <p>The arc is the journey of an idea, from first spark to a decision. The folio is the case each idea becomes. The portfolio is all of them together. And the goal is GOAL, Greater Organizational Alignment: every idea checked against the strategy, so the whole organization pulls the same way.</p>
            </div>
            <Lexicon />
            <Flow />
            <p className="roles-hint">Pick a role to light up its path in the flow above.</p>
            <Roles />
            <p className="more"><a href="/how-it-works">See the full diagram</a></p>
          </div>
        </Sec>

        <Sec tone="paper" id="goal" aria-labelledby="h-goal">
          <div className="wrap">
            <div className="head head-split">
              <h2 id="h-goal">Four guided steps to a reviewer dossier.</h2>
              <p>Every idea goes through the same four steps: capture, three checks, close gaps and regenerate. Out comes a reviewer dossier with verdicts, evidence, strategy fit and the full transcript.</p>
            </div>
            <CubeRail />
            <p className="more"><a href="/how-it-works">See how it works</a></p>
          </div>
        </Sec>

        <Sec tone="white" id="portfolio" aria-labelledby="h-portfolio" art={<BgArt tr="blocks" bl="folder" side="blocks" />}>
          <div className="wrap">
            <div className="head head-mid">
              <h2 id="h-portfolio"><span>Every idea in one place,</span> <span>ranked with reasons.</span></h2>
              <p>See what is coming in, by department, problem and priority, including the priorities nobody has proposed ideas for yet. Spot shared needs across teams. Rank every idea with reasons, decide, and keep every decision on record.</p>
            </div>
            <Board />
            <p className="note">Illustrative. Names, scores and figures are hypothetical.</p>
            <p className="more"><a href="/portfolio-view">Explore the Portfolio View</a></p>
          </div>
        </Sec>

        <Sec tone="char" id="rfp" aria-labelledby="h-rfp" art={<BgArt tr="folder" bl="page" side="net" at="sl" />}>
          <div className="wrap rfp-grid">
            <div className="head">
              <h2 id="h-rfp">The best ideas become RFPs, drafted from the evidence.</h2>
              <ul className="ticks">
                <li>Written for the idea, from its case and the investigation questions</li>
                <li>Anything ArcFolios does not know is marked <mark>[to fill]</mark>, never invented</li>
                <li>Downloads as a Word document in your own template</li>
                <li>Nothing is sent to vendors from ArcFolios</li>
              </ul>
              <p className="more"><a href="/portfolio-view#rfp">See how RFP drafts work</a></p>
            </div>
            <RfpCard />
          </div>
        </Sec>

        <Sec tone="white" id="evidence" aria-labelledby="h-evidence" art={<BgArt tr="page" bl="net" side="blocks" />}>
          <div className="wrap">
            <div className="head"><h2 id="h-evidence">ArcFolios shows its working.</h2><p>Leaders can trace every finding before they trust it.</p></div>
            <Trust />
          </div>
        </Sec>

        <Sec tone="paper" id="industries" aria-labelledby="h-ind">
          <div className="wrap">
            <div className="head head-mid"><h2 id="h-ind">Ready for your industry today.</h2></div>
            <div className="switch">
              <a href="/industries/manufacturing">
                <svg viewBox="0 0 24 24" className="ico" aria-hidden="true"><path d="M3 21V10l6 4v-4l6 4V5h4l2 16zM7 18h2M12 18h2" /></svg>
                <span><strong>Manufacturers and suppliers</strong>From the plant floor to R&amp;D.</span>
              </a>
              <a href="/industries/dealer-groups">
                <svg viewBox="0 0 24 24" className="ico" aria-hidden="true"><path d="M3 16v-4l2-5h14l2 5v4zM3 12h18M6 16v3M18 16v3" /></svg>
                <span><strong>Automotive dealer groups</strong>From every store in the group.</span>
              </a>
            </div>
          </div>
        </Sec>

        <Sec tone="white" id="changes" aria-labelledby="h-changes" art={<BgArt tr="blocks" bl="folder" side="blocks" />}>
          <div className="wrap">
            <div className="head"><h2 id="h-changes">What changes for everyone involved.</h2></div>
            <Relay />
            <Origin />
          </div>
        </Sec>

        <Sec tone="paper" id="faq" aria-labelledby="h-faq">
          <div className="wrap faq-wrap">
            <div className="head faq-head">
              <h2 id="h-faq">Questions.</h2>
              <MailPill />
            </div>
            <FaqBoard heading="h3" />
          </div>
        </Sec>

        <CtaBand tone="crim" />
      </Page>
    </>
  );
}
