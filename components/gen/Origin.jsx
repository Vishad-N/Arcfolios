export default function Origin() {
  return (
    <div className="origin">
      <div>
        <h3>
          {"Built from our strategy work."}
        </h3>
        {" "}
        <p>
          {"ArcFolios grew out of "}
          <a href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">
            {"Soothsayer Analytics"}
          </a>
          {"’ AI strategy workshops, where ideas from every department are scored on pain versus gain to build a roadmap. ArcFolios brings that discipline to every idea as it arrives, and to the portfolio as a whole."}
        </p>
        {" "}
        <ol className="picks">
          <li>
            <button type="button" data-i="0" data-q="Start here" aria-pressed="true">
              <i>
                {"1"}
              </i>
              <span>
                {"Condition-based bearing replacement"}
              </span>
              <small>
                {"Start here"}
              </small>
            </button>
          </li>
          <li>
            <button type="button" data-i="1" data-q="Start here" aria-pressed="false">
              <i>
                {"2"}
              </i>
              <span>
                {"Digital shift handover"}
              </span>
              <small>
                {"Start here"}
              </small>
            </button>
          </li>
          <li>
            <button type="button" data-i="2" data-q="Plan it" aria-pressed="false">
              <i>
                {"3"}
              </i>
              <span>
                {"Plant-wide energy monitoring"}
              </span>
              <small>
                {"Plan it"}
              </small>
            </button>
          </li>
          <li>
            <button type="button" data-i="3" data-q="Quick fixes" aria-pressed="false">
              <i>
                {"4"}
              </i>
              <span>
                {"Label reprint shortcut"}
              </span>
              <small>
                {"Quick fixes"}
              </small>
            </button>
          </li>
          <li>
            <button type="button" data-i="4" data-q="Leave for now" aria-pressed="false">
              <i>
                {"5"}
              </i>
              <span>
                {"Custom in-house scheduler"}
              </span>
              <small>
                {"Leave for now"}
              </small>
            </button>
          </li>
        </ol>
      </div>
      {" "}
      <figure className="reveal pg-stage">
        <svg className="painboard" viewBox="0 0 520 380" role="img" aria-label="Pain versus gain board. High gain with low pain is marked Start here.">
          <defs>
            <linearGradient id="pg-best-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="pg-best-a" />
              <stop offset="1" className="pg-best-b" />
            </linearGradient>
            <linearGradient id="pg-best-l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-best-c" />
              <stop offset="1" className="pg-best-d" />
            </linearGradient>
            <linearGradient id="pg-best-r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-best-e" />
              <stop offset="1" className="pg-best-f" />
            </linearGradient>
            <linearGradient id="pg-plan-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="pg-plan-a" />
              <stop offset="1" className="pg-plan-b" />
            </linearGradient>
            <linearGradient id="pg-plan-l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-plan-c" />
              <stop offset="1" className="pg-plan-d" />
            </linearGradient>
            <linearGradient id="pg-plan-r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-plan-e" />
              <stop offset="1" className="pg-plan-f" />
            </linearGradient>
            <linearGradient id="pg-quick-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="pg-quick-a" />
              <stop offset="1" className="pg-quick-b" />
            </linearGradient>
            <linearGradient id="pg-quick-l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-quick-c" />
              <stop offset="1" className="pg-quick-d" />
            </linearGradient>
            <linearGradient id="pg-quick-r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-quick-e" />
              <stop offset="1" className="pg-quick-f" />
            </linearGradient>
            <linearGradient id="pg-leave-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="pg-leave-a" />
              <stop offset="1" className="pg-leave-b" />
            </linearGradient>
            <linearGradient id="pg-leave-l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-leave-c" />
              <stop offset="1" className="pg-leave-d" />
            </linearGradient>
            <linearGradient id="pg-leave-r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="pg-leave-e" />
              <stop offset="1" className="pg-leave-f" />
            </linearGradient>
            <radialGradient id="pg-pin" cx=".35" cy=".3" r=".8">
              <stop offset="0" className="pg-pin-a" />
              <stop offset="1" className="pg-pin-b" />
            </radialGradient>
            <radialGradient id="pg-hot" cx=".35" cy=".3" r=".8">
              <stop offset="0" className="pg-hot-a" />
              <stop offset="1" className="pg-hot-b" />
            </radialGradient>
            <radialGradient id="pg-floor">
              <stop offset="0" className="pg-floor-a" />
              <stop offset="1" className="pg-floor-b" />
            </radialGradient>
          </defs>
          <ellipse cx="260" cy="262" rx="262" ry="112" fill="url(#pg-floor)" />
          <g className="tile best" data-q="Start here" style={{ "--d": "0.00s" }}>
            <polygon fill="url(#pg-best-l)" points="156.6,106 260,164.3 260,210.3 156.6,152" />
            <polygon fill="url(#pg-best-r)" points="260,164.3 363.4,106 363.4,152 260,210.3" />
            <polygon className="top" fill="url(#pg-best-top)" points="156.6,106 260,164.3 363.4,106 260,47.7" />
            <polyline className="edge" points="156.6,106 260,164.3 363.4,106" />
            <text className="q" x="257.8" y="136.5" textAnchor="middle">
              {"Start here"}
            </text>
          </g>
          <g className="tile plan" data-q="Plan it" style={{ "--d": "0.12s" }}>
            <polygon fill="url(#pg-plan-l)" points="266.6,190 370,248.3 370,272.3 266.6,214" />
            <polygon fill="url(#pg-plan-r)" points="370,248.3 473.4,190 473.4,214 370,272.3" />
            <polygon className="top" fill="url(#pg-plan-top)" points="266.6,190 370,248.3 473.4,190 370,131.7" />
            <polyline className="edge" points="266.6,190 370,248.3 473.4,190" />
            <text className="q" x="409.6" y="195" textAnchor="middle">
              {"Plan it"}
            </text>
          </g>
          <g className="tile quick" data-q="Quick fixes" style={{ "--d": "0.24s" }}>
            <polygon fill="url(#pg-quick-l)" points="46.6,190 150,248.3 150,272.3 46.6,214" />
            <polygon fill="url(#pg-quick-r)" points="150,248.3 253.4,190 253.4,214 150,272.3" />
            <polygon className="top" fill="url(#pg-quick-top)" points="46.6,190 150,248.3 253.4,190 150,131.7" />
            <polyline className="edge" points="46.6,190 150,248.3 253.4,190" />
            <text className="q" x="150" y="222" textAnchor="middle">
              {"Quick fixes"}
            </text>
          </g>
          <g className="tile leave" data-q="Leave for now" style={{ "--d": "0.36s" }}>
            <polygon fill="url(#pg-leave-l)" points="156.6,268 260,326.3 260,334.3 156.6,276" />
            <polygon fill="url(#pg-leave-r)" points="260,326.3 363.4,268 363.4,276 260,334.3" />
            <polygon className="top" fill="url(#pg-leave-top)" points="156.6,268 260,326.3 363.4,268 260,209.7" />
            <polyline className="edge" points="156.6,268 260,326.3 363.4,268" />
            <text className="q" x="260" y="301" textAnchor="middle">
              {"Leave for now"}
            </text>
          </g>
          <path className="route draw" pathLength="1" d="M202.8 96.1Q249 74 295.2 98.6Q334 84 356.8 190Q308 176 260 275.4" />
          <g className="pin" data-i="0" style={{ "--d": "0.55s" }}>
            <g className="drop">
              <ellipse className="halo" cx="202.8" cy="96.1" rx="26" ry="14" />
              <ellipse className="foot-dot" cx="202.8" cy="96.1" rx="13" ry="7" />
              <path d="M202.8 96.1v-46" />
                <g className="head-pin">
                <circle cx="202.8" cy="50.1" r="14" />
                <text x="202.8" y="54.6" textAnchor="middle">
                  {"1"}
                </text>
              </g>
            </g>
          </g>
          <g className="pin" data-i="1" style={{ "--d": "0.67s" }}>
            <g className="drop">
              <ellipse className="halo" cx="295.2" cy="98.6" rx="26" ry="14" />
              <ellipse className="foot-dot" cx="295.2" cy="98.6" rx="13" ry="7" />
              <path d="M295.2 98.6v-46" />
                <g className="head-pin">
                <circle cx="295.2" cy="52.6" r="14" />
                <text x="295.2" y="57.1" textAnchor="middle">
                  {"2"}
                </text>
              </g>
            </g>
          </g>
          <g className="pin" data-i="2" style={{ "--d": "0.79s" }}>
            <g className="drop">
              <ellipse className="halo" cx="356.8" cy="190" rx="26" ry="14" />
              <ellipse className="foot-dot" cx="356.8" cy="190" rx="13" ry="7" />
              <path d="M356.8 190v-46" />
                <g className="head-pin">
                <circle cx="356.8" cy="144" r="14" />
                <text x="356.8" y="148.5" textAnchor="middle">
                  {"3"}
                </text>
              </g>
            </g>
          </g>
          <g className="pin" data-i="3" style={{ "--d": "0.91s" }}>
            <g className="drop">
              <ellipse className="halo" cx="145.6" cy="190" rx="26" ry="14" />
              <ellipse className="foot-dot" cx="145.6" cy="190" rx="13" ry="7" />
              <path d="M145.6 190v-46" />
                <g className="head-pin">
                <circle cx="145.6" cy="144" r="14" />
                <text x="145.6" y="148.5" textAnchor="middle">
                  {"4"}
                </text>
              </g>
            </g>
          </g>
          <g className="pin" data-i="4" style={{ "--d": "1.03s" }}>
            <g className="drop">
              <ellipse className="halo" cx="260" cy="275.4" rx="26" ry="14" />
              <ellipse className="foot-dot" cx="260" cy="275.4" rx="13" ry="7" />
              <path d="M260 275.4v-46" />
                <g className="head-pin">
                <circle cx="260" cy="229.4" r="14" />
                <text x="260" y="233.9" textAnchor="middle">
                  {"5"}
                </text>
              </g>
            </g>
          </g>
          <text className="ax" transform="translate(150 276) rotate(29.4)" y="30" textAnchor="middle">
            {"Pain, low to high"}
          </text>
          <text className="ax" transform="translate(150 122) rotate(-29.4)" y="-28" textAnchor="middle">
            {"Gain, low to high"}
          </text>
        </svg>
        {" "}
        <p className="pg-read">
          <b>
            {"Condition-based bearing replacement"}
          </b>
          <span>
            {"Start here: high gain, low pain"}
          </span>
        </p>
        {" "}
        <figcaption className="note">
          {"Illustrative. Ideas and positions are hypothetical."}
        </figcaption>
      </figure>
    </div>
  );
}
