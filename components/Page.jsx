import { Children, Fragment } from 'react';

// the three-layer paper edge between two differently toned sections
function Divider({ from, to }) {
  return (
    <div className={`div div-pages on-${from}`} aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path className="f-grey" d="M60 80V16q0-10 10-10h1300q10 0 10 10v64z" />
        <path className={`f-mid-${to}`} d="M30 80V36q0-10 10-10h1360q10 0 10 10v44z" />
        <path className={`f-${to}`} d="M0 80V56q0-10 10-10h1420q10 0 10 10v24z" />
      </svg>
    </div>
  );
}

/** @param {{ tone: string, className?: string, art?: import('react').ReactNode, children?: import('react').ReactNode, [prop: string]: any }} props */
export function Sec({ tone, className = '', art, children, ...props }) {
  return (
    <section className={`sec tone-${tone} ${className}`} {...props}>
      {art}
      {children}
    </section>
  );
}

export default function Page({ children }) {
  const sections = /** @type {import('react').ReactElement<{ tone?: string }>[]} */ (Children.toArray(children));
  const list = sections.filter(c => c.props?.tone);
  return (
    <main id="main">
      {list.map((section, i) => {
        const tone = section.props.tone;
        const next = list[i + 1]?.props.tone ?? 'char'; // the footer is charcoal
        return (
          <Fragment key={i}>
            {section}
            {tone !== next && <Divider from={tone} to={next} />}
          </Fragment>
        );
      })}
    </main>
  );
}
