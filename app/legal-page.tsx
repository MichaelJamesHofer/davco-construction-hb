import type { ReactNode } from "react";
import Link from "next/link";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  summary: string;
  intro: ReactNode;
  children: ReactNode;
  effectiveDate?: string;
};

export default function LegalPage({
  eyebrow,
  title,
  summary,
  intro,
  children,
  effectiveDate = "July 22, 2026",
}: LegalPageProps) {
  return (
    <div className="legal-page">
      <a className="skip-link" href="#legal-content">
        Skip to legal information
      </a>

      <header className="legal-header">
        <div className="content-wrap legal-header-inner">
          <Link className="legal-brand" href="/" aria-label="Davco Construction home">
            <img
              src="/davco-logo.webp"
              width="480"
              height="360"
              alt="Davco Construction"
            />
          </Link>
          <Link className="legal-back" href="/">
            Back to site <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <main className="legal-main" id="legal-content" tabIndex={-1}>
        <section className="legal-hero" aria-labelledby="legal-title">
          <div className="content-wrap">
            <p className="eyebrow">{eyebrow}</p>
            <h1 id="legal-title">{title}</h1>
            <p className="legal-summary">{summary}</p>
            <p className="legal-effective">Effective {effectiveDate}</p>
          </div>
        </section>

        <div className="legal-body content-wrap">
          <aside className="legal-intro" aria-label="Davco company information">
            {intro}
          </aside>
          <div className="legal-copy">{children}</div>
        </div>
      </main>

      <footer className="legal-footer">
        <div className="content-wrap legal-footer-inner">
          <p>
            Davco Construction Co · Licensed California General Contractor ·
            {" "}
            <a
              href="https://cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=825241"
              target="_blank"
              rel="noreferrer"
              aria-label="Verify Davco Construction license 825241 with CSLB"
            >
              CSLB #825241 <span aria-hidden="true">↗</span>
            </a>
          </p>
          <nav aria-label="Legal and contact links">
            <Link href="/website-terms/">Website Terms</Link>
            <Link href="/privacy/">Privacy</Link>
            <button
              className="footer-analytics"
              type="button"
              data-analytics-settings
            >
              Analytics choices
            </button>
            <a href="mailto:hello@davcoconstructionhb.com">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
