import Page, { Sec } from '@/components/Page';
import { BgArt } from '@/components/parts';
import DemoForm from '@/components/DemoForm';
import DemoShapes from '@/components/gen/DemoShapes';

export const metadata = {
  title: 'Book an ArcFolios Demo',
  description: 'See ArcFolios take one idea from a first conversation to an evidence-backed case, a ranked portfolio and an RFP draft.',
  alternates: { canonical: '/book-a-demo' },
};

export default function BookDemo() {
  return (
    <Page>
      <Sec tone="crim" id="demo" aria-labelledby="h-demo" art={<><BgArt bl="page" /><DemoShapes /></>}>
        <div className="wrap demo-grid">
          <div className="head">
            <p className="eyebrow">Book a demo</p>
            <h1 id="h-demo">See ArcFolios with an idea from your organization.</h1>
            <p>A walkthrough with our team, using an idea from your own organization if you have one.</p>
            <h2 className="sr">What to expect</h2>
            <ol className="expect">
              <li><b>Tell us about your organization.</b> Industry, size and how ideas reach leaders today.</li>
              <li><b>We take one idea through GOAL, Greater Organizational Alignment.</b> From first conversation to dossier.</li>
              <li><b>See the Portfolio View and an RFP draft.</b> And how ArcFolios would be set up for you.</li>
            </ol>
          </div>
          <DemoForm />
        </div>
      </Sec>
    </Page>
  );
}
