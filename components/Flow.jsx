import { Legend } from './parts';

// role icons, the same glyphs as the role cards (Roles.jsx); shown on phones only
const ICONS = {
  admin: 'M4 7h9M17 7h3M4 17h3M11 17h9M13 4.5h4v5h-4zM7 14.5h4v5H7z',
  contributor: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  leadership: 'M4 20h16M7 20v-7M12 20V5M17 20v-10',
  sponsor: 'M5 21V4M5 4h13l-3 4.5 3 4.5H5',
  procurement: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
};

// The How ArcFolios works diagram. `full` is the How it works page: blueprint wording for every box
// and the extra roadmap connector label.
/**
 * @param {boolean} full
 * @returns {[key: string, name: string, link: string | null, nodes: [title: string, text: string | null, kind?: string][]][]}
 */
const lanes = full => [
  ['admin', 'Admin', null, [
    ['Admin portal', full ? 'Sets up each company in guided screens: industry, departments and business units, the checks to run, priorities, pillars and P&L lines, and branding' : 'Industry, departments, checks, priorities, P&L lines and branding'],
  ]],
  ['contributor', 'Contributor', 'configures', [
    ['Capture', 'Conversational, structured write-up'],
    ['Three checks', 'Internal, external and strategy'],
    ['Close gaps', 'Questions from the evidence'],
    ['Regenerate', 'Draft v2, approved by the author'],
    ['Reviewer dossier', 'Verdicts, evidence, strategy fit, transcript', 'key'],
  ]],
  ['leadership', 'Leadership', 'many ideas, aggregated', [
    ['Every vetted idea', 'Dossiers from across the organization', 'many'],
    ['Portfolio View', 'Explore, rank and decide, with reasons', 'key'],
    ['Strategy', 'Priorities and pillars', 'road'],
    ['Roadmap', full ? 'Sequenced plan' : 'Sequenced plan. Initiatives become RFPs.', 'road'],
  ]],
  ['sponsor', 'Sponsor', 'approved ideas', [
    ['Investigation', full ? 'Approved ideas get a lead, a target date and questions' : 'A lead, a target date and questions'],
    ['RFP draft', 'Written from the evidence, for your team to complete', 'key'],
    ['Vendor quotations', 'Responses from selected vendors', 'road'],
    ['Quotation review', 'Responses analyzed and compared', 'road'],
  ]],
  ['procurement', 'Procurement', 'quotation selected', [
    ['Award and PO', 'Contract awarded, purchase order issued', 'road'],
    ['Proof of concept', null, 'road'],
    ['Milestones', full ? 'Vendor delivers against agreed milestones' : 'Delivered as agreed', 'road'],
    ['Payment', 'Released as milestones are met', 'road'],
  ]],
];

export default function Flow({ full = false }) {
  return (
    <>
      <div className="flow" role="group" aria-label="Flow: an admin configures ArcFolios, a contributor's idea passes four steps into a reviewer dossier, leadership ranks dossiers in the Portfolio View, sponsors investigate approved ideas and draft RFPs, and procurement stages are on the roadmap.">
        {lanes(full).map(([key, name, link, nodes], i) => (
          <div key={key} style={{ display: 'contents' }}>
            {link && <p className={key === 'procurement' ? 'link-label road' : 'link-label'}>{link}</p>}
            {full && key === 'sponsor' && <p className="link-aside">roadmap initiatives become RFPs</p>}
            <div className="lane reveal" data-lane={key}>
              <h3 className="lane-name"><svg className="lane-ico" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[key]} /></svg>{name}{key === 'procurement' && <> <small>through connected tools</small></>}</h3>
              <ol className={i === 0 ? 'track t1' : 'track'}>
                {nodes.map(([title, text, kind]) => (
                  <li key={title} className={kind ? `node ${kind}` : 'node'}><b>{title}</b>{text && <span>{text}</span>}</li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
      <Legend />
    </>
  );
}
