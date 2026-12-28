import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import ScrollReveal from "../components/ScrollReveal"
import Seo from "../components/seo"

const BOOKING_URL = "https://cal.com/quantably/30min"
const EMAIL = "peter@quantably.co"

const COMMON_QUESTIONS = [
  {
    q: "What is the difference between a taxonomy, an ontology, and a knowledge graph?",
    a: "In plain English, they are three levels of structure. A taxonomy is a list of categories or tags (like topics, subjects, or care themes). An ontology is a set of rules describing the types of things in your world and how they connect (for example, a Guidance Report contains Recommendations, applies to an Age Group, and supersedes an earlier Edition). A knowledge graph is the live database populated with your actual content following those rules.",
  },
  {
    q: "Do we actually need an ontology or a knowledge graph?",
    a: "Often, no. Many organisations do not need a full knowledge graph to get trustworthy AI. A small, clean version-zero data model (just the handful of objects, labels, and relationships that matter for real user questions) usually gets you most of the benefit at a fraction of the cost and maintenance.",
  },
  {
    q: "How do we know which level of structure we need?",
    a: "That is exactly what this two-week sprint is designed to answer. Instead of guessing or starting a six-month modelling project, we test what a modern LLM can already handle on your real content, see where it fails, and define only the minimum structure needed to fix those failures.",
  },
  {
    q: "We already switched on AI search (or a Copilot/Gemini pilot) over our site. Is this still relevant?",
    a: "Yes. Turning on AI search over existing web pages and PDFs is quick, but teams often find the answers are patchy, miss connections between documents, or cite outdated material. The sprint gives you an honest evaluation against real practitioner questions and shows the smallest data-model changes needed to make it trustworthy.",
  },
  {
    q: "Our content is mostly messy PDFs, Word documents, and web pages. Are we too early?",
    a: "No, that is the normal starting point. You do not need to clean up or migrate your whole library before we start. Sharing a representative sample of documents and any existing tags or prototypes is enough for the sprint.",
  },
  {
    q: "We already have a large legacy taxonomy. Do we have to throw it away?",
    a: "No. Legacy taxonomies usually grow over years to serve different teams and websites. In the sprint we prune what you already have down to a clean starter vocabulary for v0, keeping the distinctions that actually improve retrieval and dropping the bloat.",
  },
  {
    q: "How does this stop AI mixing up old guidance with current guidance, or the wrong audience?",
    a: "Raw document search treats every chunk of text roughly the same, which is why it struggles with superseded guidance, version dates, jurisdictions, or target groups. Capturing those boundaries explicitly in a lightweight v0 data model is usually the quickest way to make answers reliable.",
  },
  {
    q: "Do we need an internal engineering team to use the output?",
    a: "No. The model pack is written in plain English so subject experts, policy leads, and product owners can sign off on it, while still being concrete enough to hand straight to an internal engineer, an external agency, or a small follow-on prototype.",
  },
]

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

        <div className="kas-print-brand">Quantably</div>
        <div className="kas-print-kicker">
          <span className="kas-print-kicker-bar" aria-hidden="true" />
          QUANTABLY&nbsp;&nbsp;|&nbsp;&nbsp;KNOWLEDGE ARCHITECTURE SPRINT
        </div>
        <div className="hero-above">Knowledge Architecture Sprint</div>
        <h1 className="kas-title">
          Trustworthy AI starts with the right data model, not a massive
          knowledge graph.
        </h1>
        <p className="kas-subtitle">
          For document-heavy organisations building AI products that have to be
          reliable. A fixed-fee, two-week sprint to find the minimum viable
          data model for your content and expertise.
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
          <a
            href="/knowledge-architecture-sprint/one-pager.pdf"
            className="kas-pdf-download"
          >
            Download PDF
          </a>
        </div>
      </div>

      <div className="kas-content">
        <ScrollReveal className="cs-section">
          <p className="kas-compare-lead">
            Better models won't fix this on their own. No matter how intelligent
            the model gets, it cannot guess organisational decisions and rules
            that are missing or contradictory across your documents.
          </p>
          <div className="kas-compare">
            <div className="kas-compare-head">
              <span>Approach</span>
              <span>Outcome</span>
            </div>

            <div className="kas-compare-row">
              <svg className="kas-compare-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 4.5h8.5A1.5 1.5 0 0 1 18 6v12" />
                <rect x="5" y="6.5" width="11.5" height="13" rx="1.2" />
                <path d="M8 10.5h5.5M8 13.5h5.5M8 16.5h3.5" />
              </svg>
              <div className="kas-compare-copy">
                <div className="kas-compare-title">LLM in front of raw PDFs</div>
                <div className="kas-compare-sub">No shared structure or definitions</div>
              </div>
              <div className="kas-compare-status">Unreliable</div>
            </div>

            <div className="kas-compare-row">
              <svg className="kas-compare-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="6" cy="7" r="1.7" />
                <circle cx="17.5" cy="6" r="1.7" />
                <circle cx="12" cy="12" r="1.7" />
                <circle cx="7" cy="17.5" r="1.7" />
                <circle cx="18" cy="16.5" r="1.7" />
                <path d="M7.4 8.3 10.7 11M16.2 7.3 13.3 10.8M10.8 13.2 8.2 16.2M13.4 13.1 16.6 15.4M6.6 8.6 16.8 15.6M17.6 7.4 8.2 16.4" />
              </svg>
              <div className="kas-compare-copy">
                <div className="kas-compare-title">Full ontology or knowledge graph upfront</div>
                <div className="kas-compare-sub">Months modelling before shipping</div>
              </div>
              <div className="kas-compare-status">Stalls out</div>
            </div>

            <div className="kas-compare-rule" />

            <div className="kas-compare-row kas-compare-row-spot">
              <svg className="kas-compare-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="6" cy="12" r="2.1" />
                <circle cx="18" cy="7" r="2.1" />
                <circle cx="18" cy="17" r="2.1" />
                <path d="M8 11.2 16 8.1M8 12.8 16 15.9" />
              </svg>
              <div className="kas-compare-copy">
                <div className="kas-compare-title">Minimum viable model</div>
                <div className="kas-compare-sub">Map core concepts, discover the rest through real use&nbsp;cases</div>
              </div>
              <div className="kas-compare-pill">Sweet spot</div>
            </div>

            <p className="kas-compare-takeaway">Start small. Ship early. Let real use cases grow the model.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal className="cs-section">
          <h2>Outcomes</h2>
          <ul className="kas-outcomes">
            <li>
              <strong>Clear architecture choices:</strong> know which data store
              your AI products actually need, and what a taxonomy, ontology, or
              knowledge graph each unlocks
            </li>
            <li>
              <strong>A foundational data model:</strong> a clean v0 model you
              can build and iterate new AI products on
            </li>
            <li>
              <strong>A systematic way to evaluate:</strong> concrete test
              queries to check whether new AI products built on the model are
              reliable
            </li>
            <li>
              <strong>A repeatable method:</strong> a bottom-up framework for
              discovering and evolving your data model as new content and use
              cases arrive
            </li>
          </ul>
        </ScrollReveal>

        <ScrollReveal className="cs-section kas-print-hide">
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

        <ScrollReveal className="cs-section kas-print-hide">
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
              <p>
                For teams who want the grounding first, the session can start
                with an optional plain-English opening module covering
                taxonomies, ontologies, knowledge graphs, and how they work
                with LLMs, so domain and technical stakeholders share the same
                language before modelling begins.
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

        <ScrollReveal className="cs-section kas-print-page2">
          <h2>What you walk away with</h2>
          <ul className="kas-outcomes">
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

          <figure className="kas-figure kas-print-hide">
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

        <ScrollReveal className="cs-section kas-print-hide">
          <h2>Why Quantably</h2>
          <p>
            I have spent 15 years working on applied AI and data systems across
            IBM, Elsevier (AI across 500+ academic journals), Experian, and
            startups. My focus is finding the simplest structure that earns real
            user trust, rather than over-engineering a model you will struggle
            to maintain.
          </p>
        </ScrollReveal>

        <ScrollReveal className="cs-section kas-print-page3">
          <h2>Common questions</h2>
          <div className="kas-faq">
            {COMMON_QUESTIONS.map(({ q, a }) => (
              <details key={q} className="kas-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="cs-section kas-print-commercials">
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
        <p className="kas-print-next">
          Book a 15-minute intro call at{" "}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            cal.com/quantably/30min
          </a>
          , or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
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
