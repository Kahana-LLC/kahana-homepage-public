export const ADAM_EMAIL = 'adam@kahana.io';
export const ADAM_LINKEDIN = 'https://www.linkedin.com/in/adam-kershner/';
export const ADAM_CALENDLY = 'https://calendly.com/adam-kahana-s5hl/kahana-collab-intro-15-min';
export const ADAM_PROFILE = 'https://kahana.io/profile/adam-kershner';
export const PORTFOLIO_STARTED = 'December 9, 2026';
export const PORTFOLIO_STARTED_SHORT = 'December 9';

export function HumanHandoff({ onReportBug, compact = false, hideLine = false }) {
  return (
    <div className={`rounded-2xl bg-white text-[#3B2F1A] ${compact ? 'px-3 py-2' : 'px-3 py-3'}`}>
      {hideLine ? null : (
        <p className="text-sm leading-relaxed">AI can’t answer everything. Talk to the human:</p>
      )}
      <div className="mt-2 flex flex-col gap-1.5 text-sm">
        <a className="portfolio-text-link" href={`mailto:${ADAM_EMAIL}`}>
          {ADAM_EMAIL}
        </a>
        <a className="portfolio-text-link" href={ADAM_LINKEDIN} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="portfolio-text-link" href={ADAM_CALENDLY} target="_blank" rel="noopener noreferrer">
          Set up time 🍵
        </a>
        {onReportBug ? (
          <button type="button" className="portfolio-chrome-btn text-left text-sm text-[#3B2F1A]" onClick={onReportBug}>
            Report a bug
          </button>
        ) : null}
      </div>
    </div>
  );
}
