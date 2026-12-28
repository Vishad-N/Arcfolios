export default function Converge() {
  return (
    <div className="converge reveal">
      <ul className="sources">
        <li>
          <h3>
            {"Internal check"}
          </h3>
          <p>
            {"Prior ideas and your own documents, across plants, programs and functions, so earlier work surfaces before effort is duplicated."}
          </p>
        </li>
        <li>
          <h3>
            {"External check"}
          </h3>
          <p>
            {"Comparable products, published research, public company filings and, where licensed, patents."}
          </p>
        </li>
        <li>
          <h3>
            {"Strategy check"}
          </h3>
          <p>
            {"Your stated priorities, AI and data pillars, P&L lines, cost and quality targets, and roadmap items."}
          </p>
        </li>
      </ul>
      {" "}
      <svg className="joins" viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">
        <path className="draw" pathLength="1" d="M0 66C110 66 90 200 200 200" />
        <path className="draw" pathLength="1" d="M0 200H200" />
        <path className="draw" pathLength="1" d="M0 334C110 334 90 200 200 200" />
        <path className="pulse" d="M0 66C110 66 90 200 200 200M0 200H200M0 334C110 334 90 200 200 200" />
      </svg>
      {" "}
      <article className="summary card-key">
        <h3>
          {"One validation summary"}
        </h3>
        {" "}
        <p className="muted small">
          {"With a novelty verdict: how new the idea is."}
        </p>
        {" "}
        <dl>
          <div>
            <dt>
              {"Originality"}
            </dt>
            <dd>
              <span className="meter" style={{ "--v": ".62" }}>
                <i />
              </span>
              <b>
                {"62"}
              </b>
            </dd>
          </div>
          <div>
            <dt>
              {"Internal overlap"}
            </dt>
            <dd>
              <span className="meter" style={{ "--v": ".38" }}>
                <i />
              </span>
              <b>
                {"38"}
              </b>
            </dd>
          </div>
          <div>
            <dt>
              {"Strategy fit"}
            </dt>
            <dd>
              <span className="meter" style={{ "--v": ".84" }}>
                <i />
              </span>
              <b>
                {"84"}
              </b>
            </dd>
          </div>
          <div>
            <dt>
              {"Timing"}
            </dt>
            <dd>
              <span className="meter" style={{ "--v": ".71" }}>
                <i />
              </span>
              <b>
                {"71"}
              </b>
            </dd>
          </div>
        </dl>
        {" "}
        <p className="muted small">
          {"Each score comes with a plain-language rationale and a confidence level."}
        </p>
        {" "}
        <p className="note">
          {"Illustrative. Scores are hypothetical."}
        </p>
      </article>
    </div>
  );
}
