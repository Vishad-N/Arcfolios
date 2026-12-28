export default function Folio() {
  return (
    <figure className="folio">
      <div className="folio-tabs" role="tablist" aria-label="Parts of the reviewer dossier">
        <button type="button" role="tab" id="d1" aria-controls="dp1" aria-selected="true">
          <i aria-hidden="true">
            {"1"}
          </i>
          <span>
            {"The write-up"}
          </span>
        </button>
        {" "}
        <button type="button" role="tab" id="d2" aria-controls="dp2" aria-selected="false" tabIndex={-1}>
          <i aria-hidden="true">
            {"2"}
          </i>
          <span>
            {"Verdict and scores"}
          </span>
        </button>
        {" "}
        <button type="button" role="tab" id="d3" aria-controls="dp3" aria-selected="false" tabIndex={-1}>
          <i aria-hidden="true">
            {"3"}
          </i>
          <span>
            {"Curated evidence"}
          </span>
        </button>
        {" "}
        <button type="button" role="tab" id="d4" aria-controls="dp4" aria-selected="false" tabIndex={-1}>
          <i aria-hidden="true">
            {"4"}
          </i>
          <span>
            {"The transcript"}
          </span>
        </button>
        {" "}
        <button type="button" role="tab" id="d5" aria-controls="dp5" aria-selected="false" tabIndex={-1}>
          <i aria-hidden="true">
            {"5"}
          </i>
          <span>
            {"Both drafts"}
          </span>
        </button>
      </div>
      {" "}
      <div className="folio-stage">
        <div className="folio-clay" aria-hidden="true">
          <b>
            {"1"}
          </b>
        </div>
        {" "}
        <div className="folio-copy">
          <article role="tabpanel" id="dp1" aria-labelledby="d1">
            <h3>
              {"Condition-based bearing replacement"}
            </h3>
            <p>
              {"The idea as a structured case: problem, approach, benefit and where it applies."}
            </p>
          </article>
          {" "}
          <article role="tabpanel" id="dp2" aria-labelledby="d2">
            <h3>
              {"Verdict: Adjacent"}
            </h3>
            <p>
              {"How new the idea is, with originality, internal overlap, strategy fit and timing, each explained."}
            </p>
            <p className="gauges">
              <span>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="19" />
                  <circle className="val" cx="22" cy="22" r="19" pathLength="100" strokeDasharray="62 100" transform="rotate(-90 22 22)" />
                </svg>
                <b>
                  {"62"}
                </b>
                <small>
                  {"Originality"}
                </small>
              </span>
              <span>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="19" />
                  <circle className="val" cx="22" cy="22" r="19" pathLength="100" strokeDasharray="38 100" transform="rotate(-90 22 22)" />
                </svg>
                <b>
                  {"38"}
                </b>
                <small>
                  {"Overlap"}
                </small>
              </span>
              <span>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="19" />
                  <circle className="val" cx="22" cy="22" r="19" pathLength="100" strokeDasharray="84 100" transform="rotate(-90 22 22)" />
                </svg>
                <b>
                  {"84"}
                </b>
                <small>
                  {"Strategy fit"}
                </small>
              </span>
              <span>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="19" />
                  <circle className="val" cx="22" cy="22" r="19" pathLength="100" strokeDasharray="71 100" transform="rotate(-90 22 22)" />
                </svg>
                <b>
                  {"71"}
                </b>
                <small>
                  {"Timing"}
                </small>
              </span>
            </p>
          </article>
          {" "}
          <article role="tabpanel" id="dp3" aria-labelledby="d3">
            <h3>
              {"Curated evidence"}
            </h3>
            <p>
              {"Every finding with its source and whether it came from inside, outside or strategy documents."}
            </p>
            <p className="sources-list">
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 21V5l8-2v18M12 9l8 2v10M3 21h18M8 8v.1M8 12v.1M8 16v.1" />
                </svg>
                {"Press line pilot, Plant 4 (internal)"}
              </span>
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
                {"Vendor and research findings (external)"}
              </span>
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12v.1" />
                </svg>
                {"Operations plan priority (strategy)"}
              </span>
            </p>
          </article>
          {" "}
          <article role="tabpanel" id="dp4" aria-labelledby="d4">
            <h3>
              {"Questions and answers"}
            </h3>
            <p>
              {"Every question asked and every answer given."}
            </p>
            <p className="folio-quote">
              {"“What is different from the press line pilot?”"}
            </p>
          </article>
          {" "}
          <article role="tabpanel" id="dp5" aria-labelledby="d5">
            <h3>
              {"Draft v1 and draft v2"}
            </h3>
            <p>
              {"What the contributor first wrote and what they approved."}
            </p>
            <p className="folio-drafts">
              <span>
                {"Draft v1"}
              </span>
              <span>
                {"Draft v2, with changes marked"}
              </span>
            </p>
          </article>
        </div>
        {" "}
        <p className="folio-brand">
          {"Your branding, in Word and PowerPoint"}
        </p>
      </div>
      {" "}
      <figcaption className="note">
        {"Illustrative. Names, documents and findings are hypothetical."}
      </figcaption>
    </figure>
  );
}
