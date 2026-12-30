import Page, { Sec } from '@/components/Page';
import { BgArt, PageHero, CtaBand } from '@/components/parts';
import Flow from '@/components/Flow';
import CubeRail from '@/components/gen/CubeRail';
import Converge from '@/components/gen/Converge';
import Folio from '@/components/gen/Folio';
import JourneyMfg from '@/components/gen/JourneyMfg';
import Trust from '@/components/gen/Trust';

export const metadata = {
  title: 'How ArcFolios Works: The GOAL Framework',
  description: 'The GOAL framework takes an idea through four guided steps and three parallel checks, and hands leaders an evidence-backed reviewer dossier.',
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorks() {
  return (
    <Page>
      <PageHero tone="paper" eyebrow="The GOAL framework: Greater Organizational Alignment" title="Bring the idea, not the perfect wording."
        sub="ArcFolios takes a single sentence through four guided steps and three parallel checks, and hands leaders an evidence-backed reviewer dossier." />

      <Sec tone="white" id="how" aria-labelledby="h-how" art={<BgArt tr="page" bl="folder" />}>
        <div className="wrap">
          <div className="head head-mid">
            <h2 id="h-how">How ArcFolios works.</h2>
            <p>One idea becomes an evidence-backed case. Many ideas become a ranked portfolio. The best become RFPs.</p>
          </div>
          <div className="howread">
            <p>The solid boxes are available today: raw ideas go in, and reviewer dossiers, a ranked portfolio and RFP drafts come out.</p>
            <p>The dossier is the junction. Every idea moves up into the Portfolio View, where leaders rank and decide.</p>
            <p>Approved ideas move right, into investigation and an RFP draft, and on toward vendor selection and delivery.</p>
          </div>
          <Flow full />
        </div>
      </Sec>

      <Sec tone="paper" id="goal" aria-labelledby="h-goal">
        <div className="wrap">
          <div className="head head-split">
            <h2 id="h-goal">Four guided steps to a reviewer dossier.</h2>
            <p>Select a step to see what happens in it.</p>
          </div>
          <CubeRail />
        </div>
      </Sec>

      <Sec tone="char" id="checks" aria-labelledby="h-checks" art={<BgArt tr="blocks" bl="net" side="blocks" />}>
        <div className="wrap">
          <div className="head head-mid">
            <h2 id="h-checks"><span>Every idea, checked</span> <span>three ways at once.</span></h2>
            <p>Each finding is labeled by how it relates to the idea, for example supports the need, challenges it, or tried before.</p>
          </div>
          <Converge />
        </div>
      </Sec>

      <Sec tone="white" id="dossier" aria-labelledby="h-dossier">
        <div className="wrap">
          <div className="head head-mid">
            <h2 id="h-dossier">One consistent case for every idea.</h2>
            <p>Inside the reviewer dossier, in the order a reviewer reads it.</p>
          </div>
          <Folio />
        </div>
      </Sec>

      <Sec tone="paper" id="example" className="industry">
        <div className="wrap">
          <JourneyMfg />
          <p className="more"><a href="/industries/dealer-groups#example">See a dealer group example</a></p>
        </div>
      </Sec>

      <Sec tone="white" id="evidence" aria-labelledby="h-evidence" art={<BgArt tr="page" bl="net" side="blocks" />}>
        <div className="wrap">
          <div className="head"><h2 id="h-evidence">ArcFolios shows its working.</h2></div>
          <Trust full />
        </div>
      </Sec>

      <CtaBand tone="crim" />
    </Page>
  );
}
