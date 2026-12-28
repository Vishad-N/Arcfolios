import Page, { Sec } from '@/components/Page';
import { BgArt, PageHero, CtaBand } from '@/components/parts';
import SetupLamps from '@/components/gen/SetupLamps';
import Stack from '@/components/gen/Stack';
import RoadLamps from '@/components/gen/RoadLamps';

export const metadata = {
  title: 'ArcFolios Platform and Security',
  description: 'ArcFolios runs on Microsoft Azure with Microsoft Entra ID sign-in, is set up without code, and keeps every leader decision on permanent record.',
  alternates: { canonical: '/platform' },
};

const data = [
  ['Sign-in.', 'Single sign-on through Microsoft Entra ID, with your organization’s accounts.'],
  ['Access.', 'Limited to your organization’s users.'],
  ['Short-lived sessions.', 'Validation sessions are held in session storage, not in the long-term record.'],
  ['Clean records.', 'Raw search results stay out of the long-term intake record.'],
  ['Permanent decisions.', 'Leader decisions are saved as a permanent record and never overwritten.'],
  ['Modular sources.', 'External sources are added or switched on as licensing allows.'],
];

const road = [
  ['Upward, to strategy', 'The Portfolio View feeds priorities and pillars, then a sequenced roadmap whose initiatives become RFPs.'],
  ['Forward, to delivery', 'Vendor quotations and their review, then, through connected procurement tools, award and purchase order, a proof of concept, milestones and payment.'],
  ['Your own dedicated ArcFolios', 'Your own instance, at your own address, deployed from the admin portal, with your documents indexed in your own search.'],
];

export default function Platform() {
  return (
    <Page>
      <PageHero tone="paper" eyebrow="Platform and security" title="Built for the enterprise."
        sub="Set up for your organization in a few guided screens, running on Microsoft Azure, with sign-in through your own accounts." />

      <Sec tone="char" aria-labelledby="h-setup" art={<BgArt tr="blocks" bl="net" />}>
        <div className="wrap">
          <div className="head">
            <h2 id="h-setup">Set up in a few guided screens, without code.</h2>
            <p>An administrator sets up the company’s profile: industry, business units and departments, the checks to run, the company’s priorities, pillars and P&amp;L lines, and its branding. Choosing an industry fills in the departments ArcFolios already knows for it. Ready for industrial manufacturing and automotive dealer groups today.</p>
          </div>
          <SetupLamps />
          <div className="stackwrap">
            <div>
              <h2 className="sub">Built on Microsoft Azure.</h2>
              <Stack />
            </div>
            <div className="data">
              <h2 className="sub">Your data stays yours.</h2>
              <ul className="ticks">
                {data.map(([t, d]) => <li key={t}><b>{t}</b> {d}</li>)}
              </ul>
            </div>
          </div>
          <div className="roadmap">
            <p className="chip chip-road">On the roadmap</p>
            <h3>Where ArcFolios is heading.</h3>
            <p className="intro">Today ArcFolios delivers a reviewer dossier for every idea, a Portfolio View leaders can rank and decide in, investigation for approved ideas and RFP drafts. Three paths are on the roadmap.</p>
            <RoadLamps items={road} />
          </div>
        </div>
      </Sec>

      <Sec tone="white" aria-labelledby="h-built" art={<BgArt tr="page" bl="folder" />}>
        <div className="wrap head head-mid ready">
          <h2 id="h-built">Built by Soothsayer Analytics.</h2>
          <p>ArcFolios is built and supported by Soothsayer Analytics, an AI consulting firm working with enterprises since 2014. It grew out of the company’s AI strategy workshops.</p>
          <p className="more"><a href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">Visit Soothsayer Analytics</a></p>
        </div>
      </Sec>

      <CtaBand tone="crim" />
    </Page>
  );
}
