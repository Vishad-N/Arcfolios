const EMAIL = 'info@soothsayeranalytics.com';

// Frosted pill that opens to show the address on hover or keyboard focus. The whole pill is the mailto link.
export default function MailPill() {
  return (
    <a className="mail-pill" href={`mailto:${EMAIL}`} aria-label={`Still curious? Email ${EMAIL}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></svg>
      <span className="mail-lead"><span>Still curious? Email</span></span>
      <span className="mail-short"><span>us</span></span>
      <span className="mail-full"><span>{EMAIL}</span></span>
    </a>
  );
}
