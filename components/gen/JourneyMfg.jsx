export default function JourneyMfg() {
  return (
    <div className="journey">
      <h3>
        {"One sentence in. A decision-ready case out."}
      </h3>
      {" "}
      <blockquote>
        <p>
          {"“We replace conveyor bearings on a fixed schedule, even when they are fine. Can we use the vibration data we already collect to replace them only when needed?”"}
        </p>
        <cite>
          {"Maintenance technician, one plant"}
        </cite>
      </blockquote>
      {" "}
      <ol className="timeline">
        <li className="reveal">
          <b>
            {"Capture"}
          </b>
          <p>
            {"A few guided questions later, the first draft names the problem, the approach, the benefit and the lines it applies to."}
          </p>
        </li>
        <li className="reveal">
          <b>
            {"Three checks"}
          </b>
          <p>
            {"Internal: a predictive maintenance pilot on a press line at another plant. External: condition monitoring vendors and published research. Strategy: unplanned downtime is a named priority. Verdict: adjacent. Gap: no data owner named."}
          </p>
        </li>
        <li className="reveal">
          <b>
            {"Close gaps"}
          </b>
          <p>
            {"“What is different from the press line pilot?” “Who owns the vibration data today?”"}
          </p>
        </li>
        <li className="reveal">
          <b>
            {"Regenerate"}
          </b>
          <p>
            {"Draft v2 adds what the pilot taught and which lines start first. The technician approves."}
          </p>
        </li>
        <li className="reveal key">
          <b>
            {"Reviewer dossier"}
          </b>
          <p>
            {"Verdict, scores, evidence, the questions and answers, and both drafts."}
          </p>
        </li>
        <li className="reveal key">
          <b>
            {"Portfolio View"}
          </b>
          <p>
            {"Grouped with a similar idea from another plant. Leadership ranks it and approves it."}
          </p>
        </li>
        <li className="reveal">
          <b>
            {"Investigation"}
          </b>
          <p>
            {"The sponsor gets a lead, a target date and the questions to answer."}
          </p>
        </li>
        <li className="reveal key">
          <b>
            {"RFP draft"}
          </b>
          <p>
            {"Written from the evidence, for the team to complete."}
          </p>
        </li>
      </ol>
      {" "}
      <p className="note">
        {"Illustrative example. Names, documents and findings are hypothetical."}
      </p>
    </div>
  );
}
