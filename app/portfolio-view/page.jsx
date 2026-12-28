import Page, { Sec } from '@/components/Page';
import { BgArt, PageHero, CtaBand } from '@/components/parts';
import Board from '@/components/gen/Board';
import RfpCard from '@/components/gen/RfpCard';
import RoadLamps from '@/components/gen/RoadLamps';

export const metadata = {
  title: 'Portfolio View: Rank Every Idea With Reasons | ArcFolios',
  description: 'See every checked idea in one place, rank it with reasons, approve the best for investigation and draft RFPs from the evidence.',
  alternates: { canonical: '/portfolio-view' },
};

const view = [
  ['See what is coming in.', 'Ideas by department and over time, the problems raised and the kinds of solution proposed, and ideas under each strategic priority. Filter by department, problem, solution, priority, benefit and date.'],
  ['Find the gaps.', 'See the priorities nobody has proposed ideas for yet.'],
  ['See shared needs.', 'Ideas that describe the same need in different words are grouped, so leaders see when several teams raise the same problem.'],
  ['Rank with reasons.', 'Alongside the validation scores, every idea is scored from 0 to 100 against a ranking rubric set with your organization. Each score quotes the idea’s own words, and where an idea does not say enough, the score is left out rather than guessed.'],
  ['Decide.', 'Move an idea up or down with a reason, change a score with a reason, and approve the best ideas for investigation.'],
  ['Every decision on record.', 'Every move, score change, approval and outcome is saved with who, when and why.'],
];

const road = [
  ['Leadership: strategy and roadmap', 'The Portfolio View feeds priorities and pillars, then a sequenced roadmap. Roadmap initiatives become RFPs.'],
  ['Sponsor: vendors', 'After the RFP draft, responses from selected vendors are gathered, analyzed and compared.'],
  ['Procurement, through connected tools', 'Once a quotation is selected: award and purchase order, a proof of concept, milestones delivered as agreed, and payment released as milestones are met.'],
];

export default function PortfolioView() {
  return (
    <Page>
      <PageHero tone="paper" eyebrow="For leadership and sponsors" title="Every idea in one place, ranked with reasons."
        sub="Once a contributor approves their final draft, the idea goes straight to the Portfolio View, where leaders see what is coming in, rank it, decide, and take the best ideas to an RFP." />

      <Sec tone="white" id="portfolio" aria-label="The Portfolio View" art={<BgArt tr="blocks" bl="folder" />}>
        <div className="wrap">
          <Board />
          <p className="note">Illustrative. Names, scores and figures are hypothetical.</p>
          <ul className="six">
            {view.map(([t, d]) => <li key={t} className="reveal"><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </Sec>

      <Sec tone="paper" aria-labelledby="h-scores">
        <div className="wrap scores">
          <h2 id="h-scores" className="head">Two kinds of score, two different questions.</h2>
          <div className="vs">
            <article className="reveal">
              <svg viewBox="0 0 200 110" aria-hidden="true"><path d="M20 100a80 80 0 0 1 160 0M45 100a55 55 0 0 1 110 0M70 100a30 30 0 0 1 60 0M95 100a5 5 0 0 1 10 0" /></svg>
              <h3>Validation scores</h3>
              <p>Come from the three checks.</p>
              <p>Originality, internal overlap, strategy fit and timing.</p>
              <p className="ask">Ask “what do we know about this idea?”</p>
            </article>
            <article className="reveal">
              <svg viewBox="0 0 200 110" aria-hidden="true"><path d="M20 100h160M40 100V20M80 100V42M120 100V60M160 100V78" /></svg>
              <h3>Ranking score</h3>
              <p>Comes from a rubric set with your organization.</p>
              <p>One score from 0 to 100.</p>
              <p className="ask">Ask “how does it compare with the rest?”</p>
            </article>
          </div>
          <h2 className="head">Approved ideas get a sponsor.</h2>
          <p className="muted">Each approved idea moves to its sponsor with a lead, a target date and the questions to answer. The Pipeline shows every idea in investigation and its outcome: go to RFP, pilot, parked or declined, each with its reason.</p>
          <ul className="outcomes"><li>Go to RFP</li><li>Pilot</li><li>Parked</li><li>Declined</li></ul>
        </div>
      </Sec>

      <Sec tone="char" id="rfp" aria-labelledby="h-rfp" art={<BgArt tr="folder" bl="page" side="net" at="sl" />}>
        <div className="wrap rfp-grid">
          <div className="head">
            <h2 id="h-rfp">A request for proposal, drafted from the evidence.</h2>
            <p>For an approved idea, ArcFolios drafts the RFP from the idea, its check results and the investigation questions.</p>
            <ul className="ticks">
              <li>The need is written for the idea: background, outcome goals, scope and phases, requirements and data</li>
              <li>Standard sections (responsible AI and security, how to respond, vendor selection, pricing and terms) use the same standard text for every RFP</li>
              <li>Anything ArcFolios does not know is marked <mark>[to fill]</mark> and highlighted, never invented</li>
              <li>Leaders complete the draft, every edit is saved as a new version, and it downloads as a Word document in your own template, with an internal note for the leader</li>
              <li>Nothing is sent to vendors from ArcFolios</li>
            </ul>
          </div>
          <RfpCard />
        </div>
      </Sec>

      <Sec tone="char" id="roadmap" aria-labelledby="h-road">
        <div className="wrap roadmap">
          <p className="chip chip-road">On the roadmap</p>
          <h3 id="h-road">From a portfolio to a plan, and on to delivery.</h3>
          <RoadLamps items={road} />
        </div>
      </Sec>

      <CtaBand tone="crim" />
    </Page>
  );
}
