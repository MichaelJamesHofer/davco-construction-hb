import type { Metadata } from "next";
import LegalPage from "../legal-page";

export const metadata: Metadata = {
  title: "Website Terms",
  description:
    "Terms governing use of the Davco Construction Co website and project inquiry form.",
  alternates: { canonical: "/website-terms/" },
};

export default function WebsiteTermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Website Terms"
      summary="These terms govern this website and its inquiry tools. Construction work is governed only by a separate written agreement signed for the specific project."
      intro={
        <>
          <strong>Davco Construction Co</strong>
          David Wayne Gregory, sole proprietor
          <br />
          18766 Club Lane
          <br />
          Huntington Beach, CA 92648
          <br />
          <a href="tel:+17147574296">(714) 757-4296</a>
          <br />
          <a href="mailto:hello@davcoconstructionhb.com">
            hello@davcoconstructionhb.com
          </a>
          <br />
          <a href="mailto:dave@davcoconstructionhb.com">
            dave@davcoconstructionhb.com
          </a>
        </>
      }
    >
      <section aria-labelledby="terms-about">
        <h2 id="terms-about">1. About Davco</h2>
        <p>
          This website is operated by David Wayne Gregory, a California sole
          proprietor doing business as Davco Construction Co
          (&ldquo;Davco,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
          &ldquo;our&rdquo;). Davco is a Licensed California General Contractor,
          CSLB #825241. License information may be verified through the{" "}
          <a
            href="https://cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=825241"
            target="_blank"
            rel="noreferrer"
          >
            Contractors State License Board
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="terms-acceptance">
        <h2 id="terms-acceptance">2. Using This Website</h2>
        <p>
          By accessing this website, you agree to these Website Terms. You may
          use the site for lawful, personal, or business purposes related to
          learning about Davco or contacting us about a potential project. You
          may not interfere with the site, attempt unauthorized access, submit
          unlawful or malicious content, impersonate another person, or use the
          site in a way that violates applicable law.
        </p>
      </section>

      <section aria-labelledby="terms-no-contract">
        <h2 id="terms-no-contract">3. No Construction Contract Is Formed Online</h2>
        <p>
          Site content is general information, not an offer, construction
          contract, estimate, warranty, or promise to perform work. Sending a
          form, email, text, or other message—or receiving a preliminary quote
          or response—does not bind either party, authorize work, create a
          contractor-client relationship, guarantee a price, require payment,
          or reserve a project date.
        </p>
        <p className="legal-note">
          A project begins only after Davco and the customer sign a separate
          written agreement that identifies the project, scope, price, payment
          schedule, timing, and other required terms.
        </p>
      </section>

      <section aria-labelledby="terms-project-documents">
        <h2 id="terms-project-documents">4. Project Agreements Control</h2>
        <p>
          Any construction services are governed by the signed project
          agreement and properly signed change orders. If website content or
          these Website Terms conflict with a signed project agreement, the
          project agreement controls for that work. These Website Terms are not
          incorporated into a project agreement unless that agreement expressly
          says so.
        </p>
      </section>

      <section aria-labelledby="terms-content">
        <h2 id="terms-content">5. Site Content and Project Examples</h2>
        <p>
          Photographs, service descriptions, examples, timelines, and other
          content illustrate general capabilities. They do not promise an
          identical result, scope, schedule, availability, permitting outcome,
          material, or price. Every property and project is different, and any
          project-specific commitment must appear in the signed project
          agreement.
        </p>
        <p>
          We work to keep the site accurate but may correct, update, add, or
          remove content without notice. License status and classification
          information should be confirmed through CSLB when a decision depends
          on it.
        </p>
      </section>

      <section aria-labelledby="terms-third-party">
        <h2 id="terms-third-party">6. Third-Party Services and Links</h2>
        <p>
          This static site is published through GitHub Pages. Project inquiry
          forms are processed by FormSubmit and delivered to Davco by email. If
          a visitor accepts analytics, Google Analytics provides limited site
          measurement. The site may also link to CSLB or other independent
          websites. Those providers operate under their own terms and privacy
          practices, and Davco does not control their systems or content.
        </p>
      </section>

      <section aria-labelledby="terms-materials">
        <h2 id="terms-materials">7. Website Materials</h2>
        <p>
          Unless otherwise identified, the Davco name, logo, site design, copy,
          photographs, and other site materials are owned by or licensed to
          Davco. You may view and print reasonable portions for your own
          evaluation of Davco. Other reproduction, publication, sale, or
          commercial use requires prior written permission, except where law
          gives you a right to use the material.
        </p>
      </section>

      <section aria-labelledby="terms-availability">
        <h2 id="terms-availability">8. Availability and Sensitive Information</h2>
        <p>
          We do not promise that the site will always be available, secure, or
          error-free. Do not submit payment card or bank information, government
          identification numbers, passwords or access codes, health information,
          or other sensitive information through the inquiry form.
        </p>
        <p>
          Except as applicable law requires, this site is provided for general
          information without a promise that its content is complete or fit for
          a particular project. Nothing here disclaims an obligation in a signed
          construction agreement or limits a warranty, remedy, liability, or
          consumer right that cannot legally be waived.
        </p>
      </section>

      <section aria-labelledby="terms-law">
        <h2 id="terms-law">9. California Law</h2>
        <p>
          California law governs these Website Terms, without regard to
          conflict-of-law principles. A court dispute concerning only this
          website may be brought in a state or federal court serving Orange
          County, California. Any mandatory consumer protection, small-claims,
          venue, or other nonwaivable right remains available. These Website
          Terms do not require arbitration.
        </p>
      </section>

      <section aria-labelledby="terms-changes">
        <h2 id="terms-changes">10. Updates and Contact</h2>
        <p>
          We may update these Website Terms as the site or law changes. The
          effective date at the top identifies the current version, and updates
          apply when posted. Questions may be sent to{" "}
          <a href="mailto:hello@davcoconstructionhb.com">
            hello@davcoconstructionhb.com
          </a>{" "}
          or <a href="mailto:dave@davcoconstructionhb.com">dave@davcoconstructionhb.com</a>,
          or mailed to Davco Construction Co, 18766 Club Lane, Huntington Beach,
          CA 92648.
        </p>
      </section>
    </LegalPage>
  );
}
