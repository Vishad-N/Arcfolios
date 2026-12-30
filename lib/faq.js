// Blueprint B7. The first four also appear on Home.
const i = {
  folder: 'M4 6h6l2 2h8v11H4z',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  tag: 'M4 4h8l8 8-8 8-8-8zM8.5 8.5v.1',
  factory: 'M3 21V10l6 4v-4l6 4V5h4l2 16z',
  scales: 'M12 4v16M6 8h12M6 8l-3 6h6zM18 8l-3 6h6zM8 20h8',
  chat: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5',
  loop: 'M4 12a8 8 0 0 1 14-5M18 3v4h-4M20 12a8 8 0 0 1-14 5M6 21v-4h4',
  doc: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M13 4.5h4v5h-4zM7 14.5h4v5H7z',
  search: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 15l5 5',
  send: 'M3 12l18-8-7 17-3-7zM11 14l10-10',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  lock: 'M6 11h12v10H6zM8.5 11V7.5a3.500 3.500 0 0 1 7 0V11',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7v.1M8 17v.1',
};

/** @typedef {[name: string, list: [icon: string, question: string, answer: string][]]} Group */

/** @type {Group[]} */
export const groups = [
  ['About ArcFolios', [
    [i.folder, 'What is ArcFolios?', 'ArcFolios turns employee ideas into evidence-backed cases, puts them in one portfolio for leaders to rank and decide on, and drafts RFPs for the best ones.'],
    [i.target, 'What is GOAL?', 'GOAL, Greater Organizational Alignment, is the framework ArcFolios runs on: four guided steps and three parallel checks that read every idea against what the organization already knows and what it has said it wants.'],
    [i.tag, 'What happened to GOAL as a product name?', 'ArcFolios is the new name. GOAL is still the framework it runs on. The Portfolio View, RFP drafts and the admin portal have been added.'],
    [i.factory, 'Which industries is ArcFolios ready for?', 'Industrial manufacturing and automotive dealer groups today. Choosing an industry in the admin portal fills in the departments ArcFolios already knows for it.'],
  ]],
  ['Ideas and decisions', [
    [i.scales, 'Does ArcFolios decide which ideas get funded?', 'No. It prepares the case and scores each idea, with the reasons shown. Leaders decide, and every decision is recorded with its reason.'],
    [i.chat, 'What do contributors need to do?', 'Describe the idea in their own words. A short guided conversation and a few targeted questions do the rest, and the contributor approves the final draft.'],
    [i.loop, 'Does it replace our review process?', 'No. Leaders work in the Portfolio View and through your existing review process.'],
    [i.doc, 'Can it use our own strategy documents?', 'Yes. ArcFolios is configured to your priorities, pillars, P&L lines and roadmap, and to the people who review each idea.'],
    [i.sliders, 'Can we change how ideas are ranked?', 'Yes. The ranking rubric’s questions and weights are set with your organization to match your own evaluation criteria.'],
  ]],
  ['Evidence and RFPs', [
    [i.search, 'Is a patent finding a legal opinion?', 'No. Patent findings support early triage. They are not a freedom-to-operate opinion. Patent sources are connected subject to licensing.'],
    [i.send, 'Is the RFP ready to send?', 'No. It is a draft for your team to complete. Anything ArcFolios does not know is marked [to fill], and nothing is sent to vendors from ArcFolios.'],
  ]],
  ['Platform and data', [
    [i.shield, 'Where does ArcFolios run?', 'In an enterprise cloud environment, using leading large language models, with single sign-on through your organization’s accounts.'],
    [i.lock, 'How does ArcFolios handle our data?', 'Access is limited to your organization’s users. Validation sessions are short-lived, raw search results are not kept in the long-term intake record, and leader decisions are never overwritten.'],
    [i.server, 'Can we have our own dedicated instance?', 'A dedicated ArcFolios, at your own address and with your documents kept separate, is on the roadmap.'],
  ]],
];
