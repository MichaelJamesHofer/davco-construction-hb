import MobileNav from "./mobile-nav";

export default function Home() {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Davco Construction",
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
    areaServed: [
      { "@type": "City", name: "Huntington Beach" },
      { "@type": "AdministrativeArea", name: "Orange County, California" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Huntington Beach",
      addressRegion: "CA",
      addressCountry: "US",
    },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Construction" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Home Construction" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Concrete Construction" } },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Davco Construction home">
          <img
            src="/davco-logo.png"
            width="1080"
            height="715"
            alt="Davco Construction"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-call" href="tel:+17147574296" aria-label="Call Davco Construction at 714 757 4296">
          <span>Call Davco</span>
          <span aria-hidden="true">↗</span>
        </a>

        <MobileNav />
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero parallax" id="top" aria-labelledby="hero-title">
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
              Commercial construction, remodels, full builds, and concrete
              work—managed with care, clear communication, and a standard that
              does not move.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Start a project
                <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#services">
                Explore our work
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero-proof" aria-label="Contractor credentials">
            <div>
              <span className="proof-label">California</span>
              <strong>License #825241</strong>
            </div>
            <div>
              <span className="proof-label">Qualified</span>
              <strong>Licensed &amp; Bonded</strong>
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
              From commercial spaces and complete builds to the room you use
              every day, every detail should feel considered, durable, and
              complete.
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
                  <h3>Remodels</h3>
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
                  <h3>Concrete Work</h3>
                  <p>
                    Foundations, flatwork, walls, steps, and architectural
                    concrete built for the long haul.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="statement parallax-concrete" aria-label="Davco Construction standard">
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
                    <option>Commercial construction</option>
                    <option>Residential remodel</option>
                    <option>Full residential build</option>
                    <option>Concrete work</option>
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

              <div className="form-submit-row">
                <p>Please don&apos;t include payment or other sensitive information.</p>
                <button className="form-submit" type="submit">
                  Send project brief
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-wrap footer-main">
          <a className="footer-brand" href="#top" aria-label="Back to top">
            <img src="/davco-logo.png" width="1080" height="715" alt="Davco Construction" />
          </a>
          <p>Residential and commercial construction built with care in Huntington Beach, California.</p>
          <a href="https://www2.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=825241" target="_blank" rel="noreferrer">
            CSLB #825241 <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="content-wrap footer-bottom">
          <span>© {new Date().getFullYear()} Davco Construction</span>
          <a href="mailto:hello@davcoconstructionhb.com">hello@davcoconstructionhb.com</a>
          <span>Licensed &amp; Bonded General Contractor</span>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
    </>
  );
}
