export default function Ribbon() {
  return (
    <nav className="wrap ribbon" aria-label="From idea to RFP">
      <a href="#goal">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11c1 .8 1 2 1 2h4s0-1.2 1-2a6 6 0 0 0-3-11z" />
        </svg>
        <span>
          <b>
            {"One sentence"}
          </b>
          {"from anyone"}
        </span>
      </a>
      {" "}
      <a href="/how-it-works#dossier">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4" />
        </svg>
        <span>
          <b>
            {"Reviewer dossier"}
          </b>
          {"the case"}
        </span>
      </a>
      {" "}
      <a href="#portfolio">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <path d="M4 20V4M4 20h16M8 16v-4M12 16V7M16 16v-7" />
        </svg>
        <span>
          <b>
            {"Ranked portfolio"}
          </b>
          {"the decision"}
        </span>
      </a>
      {" "}
      <a href="#rfp">
        <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
          <path d="M3 12l18-8-7 17-3-7zM11 14l10-10" />
        </svg>
        <span>
          <b>
            {"RFP draft"}
          </b>
          {"the next step"}
        </span>
      </a>
    </nav>
  );
}
