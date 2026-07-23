import MobileNav from "./mobile-nav";
import ParallaxController from "./parallax-controller";
import SectionScroller from "./section-scroller";

export default function Home() {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Davco Construction Co",
    url: "https://davcoconstructionhb.com",
    telephone: "+1-714-757-4296",
    email: "hello@davcoconstructionhb.com",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-714-757-4296",
      email: "hello@davcoconstructionhb.com",
      contactType: "project inquiries",
    },
    image: "https://davcoconstructionhb.com/davco-logo.png",
    description:
      "Licensed California General Contractor, CSLB #825241, serving residential and commercial clients throughout Huntington Beach and Orange County.",
    areaServed: [
      { "@type": "City", name: "Huntington Beach" },
      { "@type": "AdministrativeArea", name: "Orange County, California" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "18766 Club Lane",
      addressLocality: "Huntington Beach",
      addressRegion: "CA",
      postalCode: "92648",
      addressCountry: "US",
    },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Construction and Tenant Improvements" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Remodeling and Additions" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ground-Up Residential Construction" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential and Commercial Concrete Construction" } },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SectionScroller />
      <ParallaxController />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Davco Construction home" data-scroll-link>
          <img
            src="/davco-logo.webp"
            width="480"
            height="360"
            alt="Davco Construction"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services" data-scroll-link>Services</a>
          <a href="#approach" data-scroll-link>Approach</a>
          <a href="#contact" data-scroll-link>Contact</a>
        </nav>

        <MobileNav />
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero parallax" id="top" aria-labelledby="hero-title" data-parallax>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content content-wrap">
            <p className="eyebrow hero-eyebrow">
              General Contractor <span /> Huntington Beach
            </p>
            <h1 id="hero-title">
              Build it right.
              <span>Make it last.</span>
            </h1>
            <p className="hero-copy">
              Residential and commercial projects—from remodels and full builds
              to custom concrete and hardscapes, including stamped finishes and
              pavers—managed with care, clear communication, and an unwavering
              standard.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact" data-scroll-link>
                Start a project
                <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#services" data-scroll-link>
                Explore our work
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero-proof" aria-label="Contractor credentials">
            <div>
              <span className="proof-label">California</span>
              <strong>Licensed General Contractor</strong>
            </div>
            <div>
              <span className="proof-label">CSLB</span>
              <strong>
                <a
                  href="https://cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=825241"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Verify Davco Construction license 825241 with CSLB"
                >
                  #825241 <span aria-hidden="true">↗</span>
                </a>
              </strong>
            </div>
            <div>
              <span className="proof-label">Capabilities</span>
              <strong>Residential + Commercial</strong>
            </div>
          </div>
        </section>

        <section className="intro-section content-wrap" aria-labelledby="intro-title">
          <div className="section-heading">
            <p className="eyebrow">Built on the details</p>
            <h2 id="intro-title">One builder.<br />Every phase.</h2>
          </div>
          <div className="intro-copy">
            <p className="lead">
              The best projects feel straightforward because the hard work is
              handled before it becomes your problem.
            </p>
            <p>
              Davco Construction brings the planning, coordination, and field
              experience needed to move residential and commercial work from
              first idea to final walkthrough—with one accountable team at the
              center.
            </p>
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="content-wrap services-heading-row">
            <div>
              <p className="eyebrow">What we build</p>
              <h2 id="services-title">Work that earns<br />its place.</h2>
            </div>
            <p>
              Across commercial construction, residential remodels and full
              builds, and concrete work, every detail should feel considered,
              durable, and complete.
            </p>
          </div>

          <div className="service-list content-wrap">
            <article className="service-card service-commercial">
              <div className="service-image" role="img" aria-label="Modern commercial construction and tenant improvement" />
              <div className="service-overlay" aria-hidden="true" />
              <div className="service-content">
                <span className="service-number">01</span>
                <div>
                  <h3>Commercial</h3>
                  <p>
                    Ground-up commercial construction, renovations, and tenant
                    improvements coordinated around real-world operations.
                  </p>
                </div>
              </div>
            </article>

            <article className="service-card service-remodel">
              <div className="service-image" role="img" aria-label="Custom coastal kitchen remodel" />
              <div className="service-overlay" aria-hidden="true" />
              <div className="service-content">
                <span className="service-number">02</span>
                <div>
                  <h3>Residential Remodels</h3>
                  <p>
                    Kitchens, baths, additions, and whole-home transformations
                    designed around the way you actually live.
                  </p>
                </div>
              </div>
            </article>

            <article className="service-card service-build">
              <div className="service-image" role="img" aria-label="Custom home framing and structural construction" />
              <div className="service-overlay" aria-hidden="true" />
              <div className="service-content">
                <span className="service-number">03</span>
                <div>
                  <h3>Full Builds</h3>
                  <p>
                    Ground-up residential construction managed from the first
                    stake to the final walkthrough.
                  </p>
                </div>
              </div>
            </article>

            <article className="service-card service-concrete">
              <div className="service-image" role="img" aria-label="Board-formed concrete wall and architectural steps" />
              <div className="service-overlay" aria-hidden="true" />
              <div className="service-content">
                <span className="service-number">04</span>
                <div>
                  <h3>Custom Concrete &amp; Hardscapes</h3>
                  <p>
                    Foundations, flatwork, walls, stamped finishes, and pavers
                    for residential and commercial projects—built for the long
                    haul.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="statement parallax-concrete" aria-label="Davco Construction standard" data-parallax>
          <div className="statement-shade" aria-hidden="true" />
          <div className="content-wrap statement-content">
            <p className="eyebrow">The Davco standard</p>
            <blockquote>
              No shortcuts.<br />No runaround.<br /><span>Just solid work.</span>
            </blockquote>
          </div>
        </section>

        <section className="approach-section content-wrap" id="approach" aria-labelledby="approach-title">
          <div className="approach-heading">
            <p className="eyebrow">How we work</p>
            <h2 id="approach-title">Clear from day one.</h2>
            <p>
              Good construction is equal parts craft and coordination. We keep
              the work moving and the decisions visible.
            </p>
          </div>
          <ol className="process-list">
            <li>
              <span>01</span>
              <div>
                <h3>Align</h3>
                <p>We get clear on scope, priorities, budget, and what success looks like.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Plan</h3>
                <p>We map selections, schedule, permitting, and the details that protect the build.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Build</h3>
                <p>We manage the field, communicate progress, and finish with care.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-grid content-wrap">
            <div>
              <p className="eyebrow">Have a project in mind?</p>
              <h2 id="contact-title">Let&apos;s walk it<br />together.</h2>
            </div>
            <div className="contact-action">
              <p>
                Tell us what you are planning and where you are in the process.
                A good build starts with a straightforward conversation.
              </p>
              <a className="direct-link phone-link" href="tel:+17147574296">
                <span>Call (714) 757-4296</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a className="direct-link email-link" href="mailto:hello@davcoconstructionhb.com">
                <span>hello@davcoconstructionhb.com</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a className="direct-link email-link" href="mailto:dave@davcoconstructionhb.com">
                <span>dave@davcoconstructionhb.com</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className="service-area">Residential &amp; commercial construction throughout Orange County</span>
            </div>
          </div>

          <div className="contact-form-band">
            <form
              className="contact-form content-wrap"
              action="https://formsubmit.co/dave@davcoconstructionhb.com"
              method="POST"
            >
            <input type="hidden" name="_subject" value="New Davco project inquiry" />
            <input type="hidden" name="_cc" value="hello@davcoconstructionhb.com" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value="https://davcoconstructionhb.com/#contact-sent" />
            <input type="hidden" name="_url" value="https://davcoconstructionhb.com/#contact" />
            <input className="form-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className="form-heading">
              <p className="eyebrow">Send a project brief</p>
              <h3>Tell us what<br />you&apos;re building.</h3>
              <p id="contact-sent" className="form-success" role="status">
                Thanks—your project brief was sent. We&apos;ll be in touch.
              </p>
              <span>Required fields are marked with an asterisk.</span>
            </div>

            <div className="form-fields">
              <div className="field-row">
                <label>
                  <span>Name *</span>
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email *</span>
                  <input type="email" name="email" autoComplete="email" required />
                </label>
              </div>

              <div className="field-row">
                <label>
                  <span>Phone</span>
                  <input type="tel" name="phone" autoComplete="tel" inputMode="tel" />
                </label>
                <label>
                  <span>Project type *</span>
                  <select name="project_type" defaultValue="" required>
                    <option value="" disabled>Select one</option>
                    <option>Commercial construction or tenant improvement</option>
                    <option>Residential remodel or addition</option>
                    <option>Ground-up residential build</option>
                    <option>Concrete work — residential or commercial</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>

              <label>
                <span>Project location</span>
                <input type="text" name="project_location" autoComplete="street-address" />
              </label>

              <label>
                <span>Tell us about the project *</span>
                <textarea name="message" rows={6} required />
              </label>

              <div className="form-disclosure">
                <p>
                  We use the information you provide to respond to this inquiry.
                  Submissions are processed by FormSubmit and delivered to Davco
                  by email. Review our{" "}
                  <a href="/privacy/" target="_blank" rel="noreferrer">
                    Privacy Notice
                  </a>
                  .
                  Please do not include payment information, government ID
                  numbers, access codes, health information, or other sensitive
                  information.
                </p>
              </div>

              <label className="form-consent">
                <input
                  type="checkbox"
                  name="contact_authorization"
                  value="Authorized and privacy notice acknowledged"
                  required
                />
                <span>
                  I authorize Davco Construction to contact me about this request
                  and acknowledge the{" "}
                  <a href="/privacy/" target="_blank" rel="noreferrer">
                    Privacy Notice
                  </a>
                  . I
                  understand that submitting this form does not create a
                  construction contract or reserve a project date. *
                </span>
              </label>

              <div className="form-submit-row">
                <p>An inquiry is not a contract, price commitment, or schedule reservation.</p>
                <button className="form-submit" type="submit">
                  Send project brief
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-wrap footer-main">
          <a className="footer-brand" href="#top" aria-label="Back to top" data-scroll-link>
            <img src="/davco-logo.webp" width="480" height="360" alt="Davco Construction" />
          </a>
          <p>Residential and commercial construction built with care in Huntington Beach, California.</p>
          <a href="https://cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=825241" target="_blank" rel="noreferrer">
            CSLB #825241 <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="content-wrap footer-bottom">
          <span>© {new Date().getFullYear()} Davco Construction</span>
          <div className="footer-legal" aria-label="Legal information">
            <a href="/website-terms/">Website Terms</a>
            <a href="/privacy/">Privacy</a>
            <button
              className="footer-analytics"
              type="button"
              data-analytics-settings
            >
              Analytics choices
            </button>
          </div>
          <a href="mailto:hello@davcoconstructionhb.com">hello@davcoconstructionhb.com</a>
          <span>Licensed California General Contractor · CSLB #825241</span>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
    </>
  );
}
