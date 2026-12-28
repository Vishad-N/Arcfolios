import Page, { Sec } from '@/components/Page';

export default function NotFound() {
  return (
    <Page>
      <Sec tone="paper" className="page-hero legal-page">
        <div className="wrap">
          <h1>Page not found.</h1>
          <div className="actions"><a className="btn btn-primary" href="/">Go to Home</a></div>
        </div>
      </Sec>
    </Page>
  );
}
