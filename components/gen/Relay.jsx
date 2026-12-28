export default function Relay() {
  return (
    <div className="relay">
      <article className="rc reveal">
        <div className="stage">
          <svg viewBox="0 0 320 180" aria-hidden="true">
            <path className="s-paper" d="M24 20h178a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H74l-24 20v-20H24a14 14 0 0 1-14-14V34a14 14 0 0 1 14-14z" />
            <path className="s-type t0" pathLength="1" d="M30 42h150" />
            <path className="s-type t1" pathLength="1" d="M30 60h166" />
            <path className="s-type t2" pathLength="1" d="M30 78h104" />
            <g className="s-pop p1">
              <rect className="s-paper" x="118" y="104" width="192" height="62" rx="12" />
              <path className="s-old" d="M134 124h88" />
              <path className="s-strike" d="M132 124h92" />
              <path className="s-new" d="M134 146h116" />
            </g>
            <g className="s-pop p2">
              <circle className="s-solid" cx="282" cy="135" r="17" />
              <path className="s-on" d="M274 135l6 6 11-12" />
            </g>
          </svg>
        </div>
        <h3>
          {"Contributors"}
        </h3>
        <p>
          {"Bring the idea in their own words and approve every change to it."}
        </p>
      </article>
      {" "}
      <article className="rc reveal">
        <div className="stage">
          <svg viewBox="0 0 320 180" aria-hidden="true">
            <path className="s-base" d="M22 150h52" />
            <rect className="s-pop s-chipbox c0" style={{ "--d": "0.00s" }} x="26" y="124" width="44" height="22" rx="6" />
            <rect className="s-pop s-chipbox c1" style={{ "--d": "0.18s" }} x="26" y="97" width="44" height="22" rx="6" />
            <rect className="s-pop s-chipbox c2" style={{ "--d": "0.36s" }} x="26" y="70" width="44" height="22" rx="6" />
            <path className="s-base" d="M98 150h52" />
            <rect className="s-pop s-chipbox c1" style={{ "--d": "0.15s" }} x="102" y="124" width="44" height="22" rx="6" />
            <rect className="s-pop s-chipbox c2" style={{ "--d": "0.33s" }} x="102" y="97" width="44" height="22" rx="6" />
            <rect className="s-pop s-chipbox c0" style={{ "--d": "0.51s" }} x="102" y="70" width="44" height="22" rx="6" />
            <rect className="s-pop s-chipbox c1" style={{ "--d": "0.69s" }} x="102" y="43" width="44" height="22" rx="6" />
            <path className="s-base" d="M174 150h52" />
            <rect className="s-gap" x="178" y="43" width="44" height="103" rx="8" />
            <g className="s-ping">
              <circle className="s-solid" cx="200" cy="94" r="14" />
              <path className="s-on" d="M200 87v9M200 101v.1" />
            </g>
            <path className="s-base" d="M250 150h52" />
            <rect className="s-pop s-chipbox c0" style={{ "--d": "0.45s" }} x="254" y="124" width="44" height="22" rx="6" />
            <rect className="s-pop s-chipbox c1" style={{ "--d": "0.63s" }} x="254" y="97" width="44" height="22" rx="6" />
            <path className="s-pillar" d="M34 166h28" />
            <path className="s-pillar" d="M110 166h28" />
            <path className="s-pillar" d="M186 166h28" />
            <path className="s-pillar" d="M262 166h28" />
          </svg>
        </div>
        <h3>
          {"Leadership"}
        </h3>
        <p>
          {"See every vetted idea against the strategy, and which priorities have none yet."}
        </p>
      </article>
      {" "}
      <article className="rc reveal">
        <div className="stage">
          <svg viewBox="0 0 320 180" aria-hidden="true">
            <rect className="s-paper" x="10" y="58" width="72" height="66" rx="12" />
            <path className="s-old" d="M24 78h44M24 92h30" />
            <circle className="s-solid" cx="80" cy="60" r="13" />
            <path className="s-on" d="M74 60l4 4 8-9" />
            <path className="s-flow" d="M86 100h38M164 100h26" />
            <g className="s-scan">
              <circle className="s-lens" cx="140" cy="94" r="18" />
              <path className="s-lens" d="M153 108l12 13" />
            </g>
            <path className="s-paper" d="M196 16h86l28 28v120a8 8 0 0 1-8 8H196a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" />
            <path className="s-paper" d="M282 16v28h28" />
            <text x="204" y="46">
              {"RFP draft"}
            </text>
            <path className="s-type t0" pathLength="1" d="M204 66h88" />
            <path className="s-type t1" pathLength="1" d="M204 84h70" />
            <path className="s-type t2" pathLength="1" d="M204 102h90" />
            <path className="s-type t3" pathLength="1" d="M204 120h54" />
            <rect className="s-fill" x="204" y="138" width="62" height="20" rx="6" />
            <text className="s-small" x="235" y="152" textAnchor="middle">
              {"to fill"}
            </text>
          </svg>
        </div>
        <h3>
          {"Sponsors"}
        </h3>
        <p>
          {"Take approved ideas into investigation and get an RFP drafted from the evidence."}
        </p>
      </article>
    </div>
  );
}
