export default function Quad() {
  return (
    <ul className="quad">
      <li className="reveal">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <path d="M4 12h9M4 7h16" />
          <path className="dash" d="M15 12h5M4 17h12" />
        </svg>
        <h3>
          {"One line, not a proposal"}
        </h3>
        <p>
          {"Strong ideas often arrive as a single sentence."}
        </p>
      </li>
      <li className="reveal">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4M12 8v4l3 2" />
        </svg>
        <h3>
          {"Already tried?"}
        </h3>
        <p>
          {"Each idea has to be checked against prior work inside the company."}
        </p>
      </li>
      <li className="reveal">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </svg>
        <h3>
          {"Already out there?"}
        </h3>
        <p>
          {"Similar products, research and patents have to be found and weighed."}
        </p>
      </li>
      <li className="reveal">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
        <h3>
          {"Does it fit?"}
        </h3>
        <p>
          {"Every idea needs a clear link to a priority, a P&L line or a roadmap item."}
        </p>
      </li>
    </ul>
  );
}
