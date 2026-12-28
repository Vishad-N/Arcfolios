export default function Roles() {
  return (
    <div className="roles" role="group" aria-label="Highlight one role in the diagram">
      <button type="button" data-role="contributor" aria-pressed="false">
        <svg className="who" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
        </svg>
        <strong>
          {"Contributor"}
        </strong>
        <span>
          {"Bring the idea, not the perfect wording. Four guided steps turn it into a reviewer dossier."}
        </span>
        <em aria-hidden="true" />
      </button>
      {" "}
      <button type="button" data-role="leadership" aria-pressed="false">
        <svg className="who" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 20h16M7 20v-7M12 20V5M17 20v-10" />
        </svg>
        <strong>
          {"Leadership"}
        </strong>
        <span>
          {"Every vetted idea in the Portfolio View, to explore, rank and decide, with reasons."}
        </span>
        <em aria-hidden="true" />
      </button>
      {" "}
      <button type="button" data-role="sponsor" aria-pressed="false">
        <svg className="who" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 21V4M5 4h13l-3 4.5 3 4.5H5" />
        </svg>
        <strong>
          {"Sponsor"}
        </strong>
        <span>
          {"Approved ideas get a lead, a target date and questions, then an RFP drafted from the evidence."}
        </span>
        <em aria-hidden="true" />
      </button>
      {" "}
      <button type="button" data-role="admin" aria-pressed="false">
        <svg className="who" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h9M17 7h3M4 17h3M11 17h9M13 4.5h4v5h-4zM7 14.5h4v5H7z" />
        </svg>
        <strong>
          {"Admin"}
        </strong>
        <span>
          {"A few guided screens set ArcFolios up for your organization, with no code."}
        </span>
        <em aria-hidden="true" />
      </button>
    </div>
  );
}
