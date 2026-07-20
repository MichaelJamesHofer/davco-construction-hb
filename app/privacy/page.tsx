import type { Metadata } from "next";
import LegalPage from "../legal-page";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Privacy notice for the Davco Construction Co website and project inquiry form.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Notice"
      summary="This notice explains what information is involved when you visit this static website or contact Davco about a potential project."
      intro={
        <>
          <strong>Privacy contact</strong>
          Davco Construction Co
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
      <section aria-labelledby="privacy-scope">
        <h2 id="privacy-scope">1. Scope and Who We Are</h2>
        <p>
          This Privacy Notice applies to davcoconstructionhb.com and project
          inquiries sent to Davco through the website, email, or telephone.
          &ldquo;Davco,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; and
          &ldquo;our&rdquo; mean David Wayne Gregory, a California sole
          proprietor doing business as Davco Construction Co.
        </p>
      </section>

      <section aria-labelledby="privacy-collect">
        <h2 id="privacy-collect">2. Information Involved</h2>
        <h3>Information you choose to provide</h3>
        <p>
          The inquiry form asks for your name, email address, project type, and
          project description. You may also provide a phone number, project
          location, and other details in your message. If you contact us another
          way, we receive the information contained in that communication.
        </p>
        <h3>Technical information handled by providers</h3>
        <p>
          This is a static website published through GitHub Pages. GitHub,
          Cloudflare or other domain and security infrastructure, FormSubmit,
          and email providers may process routine technical data needed to
          deliver and protect their services, such as an IP address, browser and
          device information, requested page, referral information, access time,
          and security or server logs. FormSubmit may also process form contents
          and anti-spam signals before delivering a submission to Davco by
          email.
        </p>
        <p className="legal-note">
          Davco does not run website analytics or advertising trackers and does
          not offer website accounts, an on-site customer database, or online
          payment processing.
        </p>
      </section>

      <section aria-labelledby="privacy-use">
        <h2 id="privacy-use">3. How We Use Information</h2>
        <p>We use information as reasonably necessary to:</p>
        <ul>
          <li>receive, evaluate, and respond to project inquiries;</li>
          <li>communicate about a requested estimate, site visit, or potential project;</li>
          <li>maintain business and correspondence records;</li>
          <li>protect the site, email systems, Davco, and others from misuse or fraud;</li>
          <li>comply with legal, licensing, insurance, tax, and recordkeeping obligations; and</li>
          <li>establish, exercise, or defend legal claims.</li>
        </ul>
        <p>
          Submitting an inquiry does not create a construction contract or
          reserve a project date. Construction records created after a contract
          is signed may be governed by additional project documents and legal
          recordkeeping requirements.
        </p>
      </section>

      <section aria-labelledby="privacy-disclose">
        <h2 id="privacy-disclose">4. When Information Is Disclosed</h2>
        <p>Information may be disclosed only as reasonably necessary to:</p>
        <ul>
          <li>
            service providers that host or secure the site, process the inquiry
            form, provide email or communications, or support Davco&apos;s business;
          </li>
          <li>
            professional advisers, insurers, regulators, law enforcement, or
            other parties when required or reasonably necessary for legal,
            safety, compliance, or claims purposes; and
          </li>
          <li>
            a successor in connection with a genuine reorganization, sale, or
            transfer of the business, subject to applicable law.
          </li>
        </ul>
        <p>
          Davco does not sell personal information, share it for cross-context
          behavioral advertising, use it for targeted advertising, or offer a
          financial incentive for personal information.
        </p>
      </section>

      <section aria-labelledby="privacy-retention">
        <h2 id="privacy-retention">5. Retention</h2>
        <p>
          Davco keeps inquiry and correspondence records only as long as
          reasonably necessary to respond, evaluate a potential project,
          maintain appropriate business records, comply with law, and resolve
          disputes. The period can vary with the nature of the inquiry and
          whether it becomes a project. Infrastructure providers may retain
          technical logs or form-processing records under their own retention
          practices.
        </p>
      </section>

      <section aria-labelledby="privacy-security">
        <h2 id="privacy-security">6. Security</h2>
        <p>
          Davco uses reasonable administrative and technical measures suited to
          a small, static business website and limits use of inquiry information
          to legitimate business purposes. No internet transmission, email, or
          storage method is completely secure. Please do not send payment or
          bank information, government identification numbers, passwords or
          access codes, health information, or other sensitive information
          through the form or ordinary email.
        </p>
      </section>

      <section aria-labelledby="privacy-cookies">
        <h2 id="privacy-cookies">7. Cookies and Browser Signals</h2>
        <p>
          Davco does not intentionally place analytics or advertising cookies
          on this website. Infrastructure or form providers may use cookies or
          similar technology needed for security, delivery, or abuse prevention
          under their own policies. Because Davco does not track visitors across
          sites or sell or share personal information for behavioral
          advertising, the site does not provide a separate Do Not Track or
          Global Privacy Control opt-out mechanism.
        </p>
      </section>

      <section aria-labelledby="privacy-rights">
        <h2 id="privacy-rights">8. California Privacy Rights</h2>
        <p>
          Depending on the law that applies to Davco and your request,
          California residents may have rights to know or access personal
          information, correct inaccurate information, request deletion, or
          receive information about disclosures. Where applicable, residents
          also have rights to opt out of a sale or sharing and to receive equal
          service after exercising a privacy right. Davco does not sell or share
          personal information as those terms are used for cross-context
          behavioral advertising.
        </p>
        <p>
          To make a request, email{" "}
          <a href="mailto:hello@davcoconstructionhb.com">
            hello@davcoconstructionhb.com
          </a>{" "}
          or <a href="mailto:dave@davcoconstructionhb.com">dave@davcoconstructionhb.com</a>,
          or call <a href="tel:+17147574296">(714) 757-4296</a>. Describe the
          request and the information or interaction involved. We may need to
          verify your identity and authority before completing a request, and we
          will respond as applicable law requires. An authorized agent may make
          a request where California law permits.
        </p>
      </section>

      <section aria-labelledby="privacy-children">
        <h2 id="privacy-children">9. Children</h2>
        <p>
          This website is intended for adults seeking construction services and
          is not directed to children under 13. Davco does not knowingly collect
          personal information from children under 13 through the site. A parent
          or guardian who believes a child submitted information may contact us
          to request review and deletion.
        </p>
      </section>

      <section aria-labelledby="privacy-links">
        <h2 id="privacy-links">10. Other Websites and Services</h2>
        <p>
          Links to CSLB and other independent services are provided for
          convenience. Their privacy practices are governed by their own
          notices, not this one. Form submissions are processed by FormSubmit,
          and the website is published through GitHub Pages.
        </p>
      </section>

      <section aria-labelledby="privacy-updates">
        <h2 id="privacy-updates">11. Updates and Contact</h2>
        <p>
          We may update this notice when the site, our practices, or applicable
          law changes. The effective date at the top identifies the current
          version. Privacy questions or requests may be sent to{" "}
          <a href="mailto:hello@davcoconstructionhb.com">
            hello@davcoconstructionhb.com
          </a>
          {" "}or <a href="mailto:dave@davcoconstructionhb.com">dave@davcoconstructionhb.com</a>,
          directed by phone to <a href="tel:+17147574296">(714) 757-4296</a>,
          or mailed to Davco Construction Co, 18766 Club Lane, Huntington Beach,
          CA 92648.
        </p>
      </section>
    </LegalPage>
  );
}
