'use client';

import { useRef, useState } from 'react';
import { Question } from '@/components/Faq';
import { groups } from '@/lib/faq';

// Four questions in each column up front; the button below shows the rest. Every question stays in
// the HTML, so search engines and the no-JavaScript view get all of them.
const SHOWN = 4;
const [about, ideas, evidence, platform] = groups;
const extra = groups.reduce((n, [, list]) => n + list.length, 0) - SHOWN * 2;

// `heading` is the level of the group titles: h2 under the FAQ page's h1, h3 under Home's h2.
/** @param {{ heading?: 'h2' | 'h3' }} props */
export default function FaqBoard({ heading: Title = 'h2' }) {
  const [all, setAll] = useState(false);
  const button = useRef(null);

  const toggle = () => {
    setAll(!all);
    // closing removes the rows above the button, so keep it in view
    if (all) requestAnimationFrame(() => button.current.scrollIntoView({ block: 'nearest' }));
  };

  /**
   * @param {import('@/lib/faq').Group} group
   * @param {{ open?: boolean, limit?: number }} [options]
   */
  const group = ([name, list], { open, limit = list.length } = {}) => (
    <div className="faq-group">
      <Title>{name}</Title>
      <div className="faq-col">
        {list.map(([icon, q, a], n) => (
          <div key={q} className={n < limit ? undefined : 'faq-extra'} hidden={n >= limit && !all}>
            <Question icon={icon} q={q} a={a} open={open && n === 0} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="faq faq-board">
        {group(about, { open: true })}
        {group(ideas, { limit: SHOWN })}
      </div>
      <div className="faq faq-board faq-extra" id="faq-more" hidden={!all}>
        {group(evidence)}
        {group(platform)}
      </div>
      <p className="faq-toggle">
        <button ref={button} className="btn btn-ghost" type="button" aria-expanded={all} aria-controls="faq-more" onClick={toggle}>
          {all ? 'Fewer questions' : `More questions (${extra})`}
        </button>
      </p>
    </>
  );
}
