import Page, { Sec } from './Page';

// The blueprint says Soothsayer Analytics supplies the legal text. None has been supplied, and none is made up here.
export default function Legal({ title }) {
  return (
    <Page>
      <Sec tone="paper" className="page-hero legal-page">
        <div className="wrap">
          <h1>{title}</h1>
          <div className="placeholder">
            <p><strong>Placeholder: legal text not yet supplied.</strong></p>
            <p>Soothsayer Analytics will provide the wording for this page before launch. Questions: <a href="mailto:info@soothsayeranalytics.com">info@soothsayeranalytics.com</a>.</p>
          </div>
        </div>
      </Sec>
    </Page>
  );
}
