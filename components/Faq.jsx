/** @param {{ icon: string, q: string, a: string, open?: boolean }} props */
export function Question({ icon, q, a, open }) {
  return (
    <details name="faq" open={open}>
      <summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>{q}</summary>
      <p>{a}</p>
    </details>
  );
}
