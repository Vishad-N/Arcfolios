export default function Board() {
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by department">
        <button type="button" data-f="all" aria-pressed="true">
          {"All departments"}
        </button>
        {" "}
        <button type="button" data-f="Maintenance" aria-pressed="false">
          {"Maintenance"}
        </button>
        {" "}
        <button type="button" data-f="Quality" aria-pressed="false">
          {"Quality"}
        </button>
        {" "}
        <button type="button" data-f="Procurement" aria-pressed="false">
          {"Procurement"}
        </button>
        {" "}
        <button type="button" data-f="Operations" aria-pressed="false">
          {"Operations"}
        </button>
      </div>
      <div className="board">
        <div className="table-card card-key">
          <div className="scroll" tabIndex={0} role="region" aria-label="Ranked ideas">
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    {"Idea"}
                  </th>
                  <th scope="col">
                    {"Department"}
                  </th>
                  <th scope="col">
                    {"Priority"}
                  </th>
                  <th scope="col">
                    {"Score"}
                  </th>
                  <th scope="col">
                    {"Status"}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="on" data-dept="Maintenance" data-why="“We already collect vibration data on every conveyor.” Lifted by strategy fit. Held back by no named data owner.">
                  <th scope="row">
                    <button type="button">
                      {"Condition-based bearing replacement"}
                    </button>
                  </th>
                  <td>
                    {"Maintenance"}
                  </td>
                  <td>
                    {"Reduce downtime"}
                  </td>
                  <td>
                    <b>
                      {"86"}
                    </b>
                  </td>
                  <td>
                    <span className="chip chip-solid">
                      {"In investigation"}
                    </span>
                  </td>
                </tr>
                <tr data-dept="Quality" data-why="“Add a vision check at the end of the line to catch missing fasteners.” Lifted by a direct link to quality targets.">
                  <th scope="row">
                    <button type="button">
                      {"Vision check for missing fasteners"}
                    </button>
                  </th>
                  <td>
                    {"Quality"}
                  </td>
                  <td>
                    {"First-pass yield"}
                  </td>
                  <td>
                    <b>
                      {"81"}
                    </b>
                  </td>
                  <td>
                    <span className="chip chip-solid">
                      {"Go to RFP"}
                    </span>
                  </td>
                </tr>
                <tr data-dept="Procurement" data-why="“Match supplier part numbers to our own on incoming invoices.” Comparable solutions are already on the market.">
                  <th scope="row">
                    <button type="button">
                      {"Supplier part number matching"}
                    </button>
                  </th>
                  <td>
                    {"Procurement"}
                  </td>
                  <td>
                    {"Cost to serve"}
                  </td>
                  <td>
                    <b>
                      {"74"}
                    </b>
                  </td>
                  <td>
                    <span className="chip chip-line">
                      {"New"}
                    </span>
                  </td>
                </tr>
                <tr data-dept="Quality" data-why="“Use warranty claim text to spot an emerging failure earlier.” Existing quality analytics work surfaced.">
                  <th scope="row">
                    <button type="button">
                      {"Warranty text early warning"}
                    </button>
                  </th>
                  <td>
                    {"Quality"}
                  </td>
                  <td>
                    {"Warranty cost"}
                  </td>
                  <td>
                    <b>
                      {"69"}
                    </b>
                  </td>
                  <td>
                    <span className="chip chip-line">
                      {"New"}
                    </span>
                  </td>
                </tr>
                <tr data-dept="Operations" data-why="Two plants submitted the same scheduling need in different words, so they are grouped into one case.">
                  <th scope="row">
                    <button type="button">
                      {"Shared scheduling idea (2 plants)"}
                    </button>
                  </th>
                  <td>
                    {"Operations"}
                  </td>
                  <td>
                    {"On-time delivery"}
                  </td>
                  <td>
                    <b>
                      {"63"}
                    </b>
                  </td>
                  <td>
                    <span className="chip chip-solid">
                      {"Grouped"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {" "}
          <p className="why" aria-live="polite">
            <strong>
              {"Why "}
              <span id="why-score">
                {"86"}
              </span>
              {":"}
            </strong>
            {" "}
            <span id="why-text">
              {"“We already collect vibration data on every conveyor.” Lifted by strategy fit. Held back by no named data owner."}
            </span>
          </p>
        </div>
        {" "}
        <div className="side">
          <figure className="panel reveal">
            <figcaption>
              {"Ideas by strategic priority"}
            </figcaption>
            {" "}
            <ul className="bars">
              <li title="Reduce downtime: 9 ideas">
                <span>
                  {"Reduce downtime"}
                </span>
                <i style={{ "--v": "1" }} />
                <b>
                  {"9"}
                </b>
              </li>
              <li title="First-pass yield: 6 ideas">
                <span>
                  {"First-pass yield"}
                </span>
                <i style={{ "--v": ".667" }} />
                <b>
                  {"6"}
                </b>
              </li>
              <li title="Cost to serve: 4 ideas">
                <span>
                  {"Cost to serve"}
                </span>
                <i style={{ "--v": ".444" }} />
                <b>
                  {"4"}
                </b>
              </li>
              <li title="Warranty cost: 3 ideas">
                <span>
                  {"Warranty cost"}
                </span>
                <i style={{ "--v": ".333" }} />
                <b>
                  {"3"}
                </b>
              </li>
              <li className="gap" title="Energy use: no ideas yet">
                <span>
                  {"Energy use"}
                </span>
                <i />
                <b>
                  {"No ideas yet"}
                </b>
              </li>
            </ul>
          </figure>
          {" "}
          <div className="panel reveal">
            <h3>
              {"Shared needs"}
            </h3>
            <p>
              {"3 ideas from 2 plants describe the same scheduling problem in different words."}
            </p>
          </div>
          {" "}
          <div className="panel reveal">
            <h3>
              {"Decision on record"}
            </h3>
            <p>
              {"Moved up by Operations Director, Mar 3. Reason: matches the downtime target."}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
