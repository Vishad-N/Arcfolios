export default function CubeRail() {
  return (
    <>
      <div className="cuberail">
        <canvas aria-hidden="true" />
        {" "}
        <div className="stops" role="tablist" aria-label="GOAL steps">
          <button role="tab" id="t1" aria-controls="p1" aria-selected="true" data-icon="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12.5h5">
            <span className="slot" aria-hidden="true">
              <i>
                {"1"}
              </i>
            </span>
            <small>
              {"Step 1"}
            </small>
            <strong>
              {"Capture"}
            </strong>
          </button>
          {" "}
          <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabIndex={-1} data-icon="M3 6l2 2 3-4M3 13l2 2 3-4M3 20l2 2 3-4M12 6h9M12 13h9M12 20h9">
            <span className="slot" aria-hidden="true">
              <i>
                {"2"}
              </i>
            </span>
            <small>
              {"Step 2"}
            </small>
            <strong>
              {"Three checks"}
            </strong>
          </button>
          {" "}
          <button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabIndex={-1} data-icon="M8 8a4 4 0 1 1 6 3.5c-1.400 .8-2 1.600-2 3.500M12 20v.200">
            <span className="slot" aria-hidden="true">
              <i>
                {"3"}
              </i>
            </span>
            <small>
              {"Step 3"}
            </small>
            <strong>
              {"Close gaps"}
            </strong>
          </button>
          {" "}
          <button role="tab" id="t4" aria-controls="p4" aria-selected="false" tabIndex={-1} data-icon="M20 11a8 8 0 0 0-14-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6">
            <span className="slot" aria-hidden="true">
              <i>
                {"4"}
              </i>
            </span>
            <small>
              {"Step 4"}
            </small>
            <strong>
              {"Regenerate"}
            </strong>
          </button>
          {" "}
          <button role="tab" id="t5" aria-controls="p5" aria-selected="false" tabIndex={-1} data-icon="M3 6h6l2 3h10v11H3zM7 14h10M7 17h6">
            <span className="slot" aria-hidden="true">
              <i>
                {"D"}
              </i>
            </span>
            <small>
              {"Output"}
            </small>
            <strong>
              {"Reviewer dossier"}
            </strong>
          </button>
        </div>
      </div>
      <div className="panels">
        <article role="tabpanel" id="p1" aria-labelledby="t1">
          <div>
            <h3>
              {"Capture"}
            </h3>
            <p>
              {"A short guided conversation turns a spark into a structured first draft covering the problem, the approach, the benefit and where it applies."}
            </p>
            <button type="button" className="step-next" data-next="t2">
              {"Next: Three checks"}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          {" "}
          <div className="demo chat">
            <p className="q">
              {"What problem does this solve?"}
            </p>
            <p className="a">
              {"Bearings get replaced on schedule even when they are fine."}
            </p>
            <p className="q">
              {"Where does it apply?"}
            </p>
            <p className="a">
              {"Every conveyor line at Plant 2."}
            </p>
          </div>
        </article>
        {" "}
        <article role="tabpanel" id="p2" aria-labelledby="t2">
          <div>
            <h3>
              {"Three checks"}
            </h3>
            <p>
              {"Internal, external and strategy checks run in parallel, each returning findings with their sources and relevance. They combine into one validation summary and a novelty verdict (how new the idea is), with scores for originality, internal overlap, strategy fit and timing."}
            </p>
            <button type="button" className="step-next" data-next="t3">
              {"Next: Close gaps"}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          {" "}
          <div className="demo lanes3">
            <p>
              <b>
                {"Internal"}
              </b>
              <i />
            </p>
            <p>
              <b>
                {"External"}
              </b>
              <i />
            </p>
            <p>
              <b>
                {"Strategy"}
              </b>
              <i />
            </p>
            <p className="sum">
              {"One validation summary"}
            </p>
          </div>
        </article>
        {" "}
        <article role="tabpanel" id="p3" aria-labelledby="t3">
          <div>
            <h3>
              {"Close gaps"}
            </h3>
            <p>
              {"The most important gaps become targeted questions. Each question is shown with its supporting evidence and a suggested way to strengthen the idea."}
            </p>
            <button type="button" className="step-next" data-next="t4">
              {"Next: Regenerate"}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          {" "}
          <div className="demo">
            <p className="q">
              {"What is different from the press line pilot?"}
            </p>
            <p className="ev">
              {"Evidence: pilot report, Plant 4"}
            </p>
            <p className="q">
              {"Who owns the vibration data today?"}
            </p>
            <p className="ev">
              {"Gap: no data owner named"}
            </p>
          </div>
        </article>
        {" "}
        <article role="tabpanel" id="p4" aria-labelledby="t4">
          <div>
            <h3>
              {"Regenerate"}
            </h3>
            <p>
              {"The answers strengthen the idea into draft v2. The author sees exactly what changed and approves it. Fields that need no change are kept as written."}
            </p>
            <button type="button" className="step-next" data-next="t5">
              {"Next: Reviewer dossier"}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          {" "}
          <div className="demo diff">
            <p>
              <b>
                {"Draft v1"}
              </b>
              {" Replace bearings only when needed."}
            </p>
            <p>
              <b>
                {"Draft v2"}
              </b>
              {" Replace bearings only when needed, "}
              <ins>
                {"starting on two lines, using what the press line pilot taught."}
              </ins>
            </p>
            <p className="ok">
              {"Approved by the author"}
            </p>
          </div>
        </article>
        {" "}
        <article role="tabpanel" id="p5" aria-labelledby="t5">
          <div>
            <h3>
              {"Reviewer dossier"}
            </h3>
            <p>
              {"Verdicts, evidence, strategy fit and the transcript, exported to Word and PowerPoint in your branding. The dossier moves into the Portfolio View."}
            </p>
            <button type="button" className="step-next" data-next="t1">
              {"Back to Capture"}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          {" "}
          <div className="demo files">
            <p>
              <b>
                {"DOCX"}
              </b>
              {"Word, in your branding"}
            </p>
            <p>
              <b>
                {"PPTX"}
              </b>
              {"PowerPoint, in your branding"}
            </p>
            <p className="ok">
              {"Moves into the Portfolio View"}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
