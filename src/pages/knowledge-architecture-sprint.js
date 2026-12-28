import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import ScrollReveal from "../components/ScrollReveal"
import Seo from "../components/seo"

const BOOKING_URL = "https://cal.com/quantably/30min"
const EMAIL = "peter@quantably.co"

const KnowledgeArchitectureSprint = ({ location }) => {
  React.useEffect(() => {
    if (!window.location.hash) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" })
        })
      })
    }
  }, [])

  return (
    <Layout location={location} title="Quantably">
      <div className="kas-header">
        <Link to="/" className="cs-back">
          &#8592; Back
        </Link>

        <div className="hero-above">Knowledge Architecture Sprint</div>
        <h1 className="kas-title">
          Trustworthy AI starts with the right data model, not a massive
          knowledge graph.
        </h1>
        <p className="kas-subtitle">
          A fixed-fee, two-week sprint to turn messy PDFs, Word documents, and
          complex legacy taxonomies into a clean, testable version-zero data
          model.
        </p>

        <div className="kas-pills">
          <span>£4,000 fixed fee (excl. VAT)</span>
          <span>Two weeks start to finish</span>
          <span>No long-term commitment</span>
        </div>

        <div className="kas-cta-row">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta"
          >
            Book a 15-minute intro call &#8594;
          </a>
          <a href={`mailto:${EMAIL}`} className="kas-email">
            or email {EMAIL}
          </a>
        </div>
      </div>

      <div className="kas-content">
        <ScrollReveal className="cs-section">
          <h2>The problem</h2>
          <p>
            Most organisations trying to build AI over their own expertise hit
            the same fork in the road:
          </p>
          <ul className="kas-fork">
            <li>
              <strong>Throw raw PDFs and Word docs at an LLM</strong>, and get
              answers your team cannot trust because context, versions, and
              relationships get muddled.
            </li>
            <li>
              <strong>Spend six months designing a full knowledge graph</strong>,
              or try to force an overly complex legacy taxonomy into a brand-new
              product before anything has shipped.
            </li>
          </ul>
          <p>
            The hard question is knowing how much explicit structure you
            actually need versus what a modern LLM can handle reliably on its
            own. This sprint gives you the answer in two weeks.
          </p>
        </ScrollReveal>

        <ScrollReveal className="cs-section">
          <h2>How it works</h2>
          <ol className="kas-steps">
            <li>
              <div className="kas-step-title">
                Sample review and pre-reading
              </div>
              <p>
                You share representative documents, existing taxonomies, or
                early prototypes. I map the core entities, inconsistencies, and
                open questions before we meet.
              </p>
            </li>
            <li>
              <div className="kas-step-title">Half-day working session</div>
              <p>
                In three to three and a half hours, we walk through real user
                journeys, prune away legacy taxonomy complexity, and agree the
                minimum viable objects and relationships worth modelling first.
              </p>
            </li>
            <li>
              <div className="kas-step-title">
                Model pack and 45-minute playback
              </div>
              <p>
                Within five working days, you receive the draft model pack and
                we walk through it together on a 45-minute call to agree next
                steps.
              </p>
            </li>
          </ol>
        </ScrollReveal>

        <ScrollReveal className="cs-section">
          <h2>What you walk away with</h2>
          <ul className="kas-deliverables">
            <li>
              <strong>Minimum viable version-zero data model:</strong> Core
              objects, attributes, and relationships, separating what genuinely
              needs explicit structure from what an LLM can handle without it.
            </li>
            <li>
              <strong>Simplified starter vocabulary:</strong> A clean,
              consistent set of terms and tags for v0, without inheriting years
              of taxonomy bloat.
            </li>
            <li>
              <strong>Verification and evaluation plan:</strong> Real-world test
              queries and pass criteria so you can measure retrieval accuracy,
              check whether extra structure actually helps, and catch
              hallucinations before launch.
            </li>
            <li>
              <strong>Fixed-fee options for the next step:</strong> Clear
              options to build a small prototype on top of the model, or hand
              the specification straight to your own engineers. No obligation to
              proceed.
            </li>
          </ul>

          <figure className="kas-figure">
            <img
              src="/knowledge-architecture-sprint-model.jpg"
              alt="Whiteboard sketch showing scattered content silos (reports and PDFs, spreadsheets, and team notes) becoming a version-zero data model of Topic, Document, and Evidence, with a shared vocabulary and test queries."
              width="1280"
              height="720"
            />
            <figcaption>
              Example sprint output: turning scattered content silos into an
              agreed version-zero data model, shared vocabulary, and test
              queries.
            </figcaption>
          </figure>
        </ScrollReveal>

        <ScrollReveal className="cs-section">
          <h2>Why Quantably</h2>
          <p>
            I have spent 15 years working on applied AI and data systems across
            IBM, Elsevier (AI across 500+ academic journals), Experian, and
            startups. My focus is finding the simplest structure that earns real
            user trust, rather than over-engineering a model you will struggle
            to maintain.
          </p>
          <div className="kas-quote">
            <div className="t-quote">
              "A terrific collaborator who helped us quickly bring our genAI
              ideas to life. Patient, pragmatic and adaptable, he effectively
              communicates choices and challenges."
            </div>
            <div className="t-name">Matt Walton</div>
            <div className="t-role">Fractional Product Leader</div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="cs-section">
          <h2>Commercials</h2>
          <ul className="cs-tech-list">
            <li className="cs-tech-item">
              <div className="cs-tech-name">Fixed fee</div>
              <p className="cs-tech-reason">
                £4,000 (excl. VAT). Reduced rate available for charities and
                non-profits.
              </p>
            </li>
            <li className="cs-tech-item">
              <div className="cs-tech-name">Timeline</div>
              <p className="cs-tech-reason">
                About two weeks from kick-off to playback.
              </p>
            </li>
            <li className="cs-tech-item">
              <div className="cs-tech-name">Your time</div>
              <p className="cs-tech-reason">
                Sharing sample documents beforehand, a half-day working session,
                and a 45-minute playback call.
              </p>
            </li>
            <li className="cs-tech-item">
              <div className="cs-tech-name">Payment</div>
              <p className="cs-tech-reason">
                50% on booking, 50% on delivery of the model pack.
              </p>
            </li>
            <li className="cs-tech-item">
              <div className="cs-tech-name">Confidentiality</div>
              <p className="cs-tech-reason">
                Redacted or representative samples are enough for most sprints.
                Everything is covered under NDA and handled in line with GDPR.
              </p>
            </li>
            <li className="cs-tech-item">
              <div className="cs-tech-name">Booking</div>
              <p className="cs-tech-reason">
                Book a call at{" "}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  cal.com/quantably/30min
                </a>
                , or email{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            </li>
          </ul>
        </ScrollReveal>
      </div>

      <ScrollReveal className="cs-cta">
        <h2>
          Want to check whether a sprint fits your content and product goals?
        </h2>
        <p className="kas-cta-note">
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or book a quick
          15-minute chat.
        </p>
        <div className="cs-cta-links">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book a Call
          </a>
          <a href={`mailto:${EMAIL}`}>Email Peter</a>
        </div>
      </ScrollReveal>
    </Layout>
  )
}

export default KnowledgeArchitectureSprint

export const Head = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Knowledge Architecture Sprint",
    description:
      "A fixed-fee, two-week sprint to turn messy PDFs, Word documents, and complex legacy taxonomies into a clean, testable version-zero data model.",
    provider: {
      "@type": "Person",
      name: "Peter Wooldridge",
      url: "https://quantably.co",
    },
    offers: {
      "@type": "Offer",
      price: "4000",
      priceCurrency: "GBP",
      description: "Fixed fee, excluding VAT",
    },
    areaServed: "GB",
    url: "https://quantably.co/knowledge-architecture-sprint/",
  }

  return (
    <>
      <Seo
        title="Knowledge Architecture Sprint"
        description="A fixed-fee, two-week sprint to turn messy PDFs, Word documents, and complex legacy taxonomies into a clean, testable version-zero data model."
        image="https://quantably.co/social-cards/homepage.png"
        twitterCardType="summary_large_image"
        pathname="/knowledge-architecture-sprint/"
      />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </>
  )
}
