export default function RfpCard() {
  return (
    <figure className="reveal">
      <article className="rfp card-key">
        <header>
          <h3 className="dossier-kind">
            {"Request for proposal, draft"}
          </h3>
          <span className="chip chip-line">
            {"Version 3"}
          </span>
        </header>
        {" "}
        <h4>
          {"Condition-based bearing replacement"}
        </h4>
        {" "}
        <section>
          <h5>
            {"Background "}
            <span className="chip chip-solid">
              {"Written for this idea"}
            </span>
          </h5>
          <p>
            {"Conveyor bearings are replaced on a fixed schedule across Plant 2. Vibration data is already collected on every line."}
          </p>
        </section>
        {" "}
        <section>
          <h5>
            {"Outcome goals "}
            <span className="chip chip-solid">
              {"Written for this idea"}
            </span>
          </h5>
          <p>
            {"Fewer unplanned stops on conveyor lines. Baseline downtime: "}
            <mark>
              {"[to fill]"}
            </mark>
          </p>
        </section>
        {" "}
        <section>
          <h5>
            {"Scope and phases "}
            <span className="chip chip-solid">
              {"Written for this idea"}
            </span>
          </h5>
          <p>
            {"Phase 1 on two lines, then plant-wide. Target start: "}
            <mark>
              {"[to fill]"}
            </mark>
          </p>
        </section>
        {" "}
        <section>
          <h5>
            {"Requirements and data "}
            <span className="chip chip-solid">
              {"Written for this idea"}
            </span>
          </h5>
          <p>
            {"Read vibration data from the existing historian. Data owner: "}
            <mark>
              {"[to fill]"}
            </mark>
          </p>
        </section>
        {" "}
        <section>
          <h5>
            {"Responsible AI, security, pricing and terms "}
            <span className="chip chip-line">
              {"Standard text"}
            </span>
          </h5>
          <p>
            {"The same standard text for every RFP, including how to respond and vendor selection."}
          </p>
        </section>
      </article>
      {" "}
      <figcaption className="note">
        {"Illustrative. Content is hypothetical."}
      </figcaption>
    </figure>
  );
}
