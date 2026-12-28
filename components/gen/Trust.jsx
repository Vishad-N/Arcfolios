export default function Trust({ full = false }) {
  return (
    <ul className="trust">
      <li className="reveal wide">
        <h3>
          {"Traceable evidence"}
        </h3>
        <p>
          {"Every finding shows its source and whether it came from inside the organization, outside it, or your strategy documents."}
        </p>
        {" "}
        <div className="ev-trace">
          <p className="ev-doc ev-find on" data-ev="0">
            <small>
              {"Finding"}
            </small>
            {"A press line pilot already tried a related approach."}
          </p>
          <p className="ev-doc ev-find" data-ev="1">
            <small>
              {"Finding"}
            </small>
            {"Comparable products and research cover part of this."}
          </p>
          <p className="ev-doc ev-find" data-ev="2">
            <small>
              {"Finding"}
            </small>
            {"The idea matches a stated operations priority."}
          </p>
          {" "}
          <div className="ev-tabs" role="group" aria-label="Choose a source to trace">
            <button type="button" data-ev="0" aria-pressed="true">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 21V5l8-2v18M12 9l8 2v10M3 21h18M8 8v.1M8 12v.1M8 16v.1" />
              </svg>
              <span>
                {"Inside"}
              </span>
            </button>
            <button type="button" data-ev="1" aria-pressed="false">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
              </svg>
              <span>
                {"Outside"}
              </span>
            </button>
            <button type="button" data-ev="2" aria-pressed="false">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12v.1" />
              </svg>
              <span>
                {"Strategy"}
              </span>
            </button>
          </div>
          {" "}
          <div className="ev-doc on" data-ev="0">
            <div className="ev-slip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h9l4 4v14H6zM15 3v4h4" />
              </svg>
              <p>
                <b>
                  {"Press line pilot, Plant 4"}
                </b>
                <small>
                  {"Internal document"}
                </small>
              </p>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="ev-doc" data-ev="1">
            <div className="ev-slip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h9l4 4v14H6zM15 3v4h4" />
              </svg>
              <p>
                <b>
                  {"Vendor and research findings"}
                </b>
                <small>
                  {"External source"}
                </small>
              </p>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="ev-doc" data-ev="2">
            <div className="ev-slip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h9l4 4v14H6zM15 3v4h4" />
              </svg>
              <p>
                <b>
                  {"Operations plan priority"}
                </b>
                <small>
                  {"Your strategy documents"}
                </small>
              </p>
              <i />
              <i />
              <i />
            </div>
          </div>
          {" "}
          <p className="ev-note">
            {"Illustrative findings, documents and score."}
          </p>
        </div>
      </li>
      <li className="reveal ev-rel">
        <h3>
          {"Clear relationships"}
        </h3>
        <p>
          {"Each finding is labeled."}
        </p>
        <ul>
          <li className="yes">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="ev-wire" />
            <b>
              {"Supports the need"}
            </b>
          </li>
          <li className="no">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h13l-3-3M20 16H7l3 3" />
            </svg>
            <span className="ev-wire" />
            <b>
              {"Challenges the idea"}
            </b>
          </li>
          <li className="was">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4M12 8v4l3 2" />
            </svg>
            <span className="ev-wire" />
            <b>
              {"Tried before"}
            </b>
          </li>
        </ul>
      </li>
      <li className="reveal ev-unsure">
        <h3>
          {"Uncertainty stated"}
        </h3>
        <p>
          {full ? "When strategy documents do not confirm a fit, ArcFolios reports it as unresolved rather than as a rejection." : "When strategy documents do not confirm a fit, ArcFolios says so rather than rejecting the idea."}
        </p>
        {" "}
        <div className="ev-track" role="img" aria-label="Reported as unresolved, not as rejected.">
          <span>
            {"Fits"}
          </span>
          <span className="is">
            {"Unresolved"}
          </span>
          <span className="not">
            {"Rejected"}
          </span>
          <i />
        </div>
      </li>
      <li className={full ? "reveal ev-score" : "reveal ev-score span2"}>
        <h3>
          {"Scores explained"}
        </h3>
        <p>
          {full ? "Each score comes with a plain-language rationale and a confidence level." : "Every score comes with a plain-language reason."}
        </p>
        {" "}
        <div className="ev-card">
          <span className="ev-ring">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="19" />
              <circle className="val" cx="22" cy="22" r="19" pathLength="100" strokeDasharray="84 100" transform="rotate(-90 22 22)" />
            </svg>
            <b>
              {"84"}
            </b>
          </span>
          {" "}
          <p>
            <b>
              {"Strategy fit"}
            </b>
            {"Matches the downtime priority."}
          </p>
          <p className="ev-conf">
            <i className="on" />
            <i className="on" />
            <i />
            {"Medium confidence"}
          </p>
        </div>
      </li>
      {full && (<>
      <li className="reveal ev-written">
        <h3>Written for reviewers</h3>
        <p>Summaries in plain language, with an optional company voice.</p>
      </li>
      <li className="reveal ev-triage span4">
        <h3>
          {"A triage aid"}
        </h3>
        <p>
          {"Patent findings support early triage. They are not a freedom-to-operate opinion, a legal view on whether a product can be made without infringing patents."}
        </p>
        {" "}
        <ul>
          <li className="yes">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
            {"Early triage"}
          </li>
          <li className="no">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
            {"Legal opinion"}
          </li>
        </ul>
      </li>
      </>)}
    </ul>
  );
}
