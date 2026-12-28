import MailPill from '@/components/MailPill';
import Page, { Sec } from '@/components/Page';
import { BgArt, CtaBand } from '@/components/parts';
import FaqBoard from '@/components/FaqBoard';
import { groups } from '@/lib/faq';

export const metadata = {
  title: 'ArcFolios FAQ',
  description: 'Answers to common questions about ArcFolios: how ideas are checked and ranked, RFP drafts, data handling and setup.',
  alternates: { canonical: '/faq' },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: groups.flatMap(([, list]) => list.map(([, q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))),
};

export default function Faq() {
  return (
    <Page>
      <Sec tone="white" className="page-hero" id="faq" art={<BgArt tr="page" bl="blocks" side="blocks" />}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <div className="wrap faq-wrap">
          <div className="head faq-head">
            <h1>Questions.</h1>
            <MailPill />
          </div>
          <FaqBoard />
        </div>
      </Sec>
      <CtaBand tone="crim" />
    </Page>
  );
}
