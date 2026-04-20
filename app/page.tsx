import { ContactForm } from "./components/contact-form";
import { SiteHeader } from "./components/site-header";

const services = [
  {
    title: "Simulation Platforms",
    icon: "🧠",
    description:
      "Interactive, scenario-driven platforms that place teams inside realistic decision environments with measurable outcomes.",
  },
  {
    title: "Web Applications",
    icon: "🌐",
    description:
      "Responsive, scalable web products for organisations, institutions, and growing businesses across Africa and beyond.",
  },
  {
    title: "Data Dashboards",
    icon: "📊",
    description:
      "Insightful reporting and analytics interfaces that turn programme and business data into clear action.",
  },
  {
    title: "E-Learning Solutions",
    icon: "🎓",
    description:
      "Learning experiences and LMS platforms for training providers, schools, and enterprise development teams.",
  },
  {
    title: "AI-Supported Tools",
    icon: "🤖",
    description:
      "Smarter feedback, assisted workflows, and intelligent automation layered into practical digital products.",
  },
  {
    title: "Brand & Digital Identity",
    icon: "🛡️",
    description:
      "Modern brand systems, polished websites, and digital touchpoints that build trust from the first visit.",
  },
];

const scenarios = [
  {
    title: "Cybersecurity Incidents",
    icon: "🔐",
    description: "Guide teams through data breaches, ransomware events, and escalating system threats.",
  },
  {
    title: "Operational Disruptions",
    icon: "⚙️",
    description: "Prepare for supply chain breakdowns, service interruptions, and continuity pressure.",
  },
  {
    title: "Financial Exposure",
    icon: "📉",
    description: "Respond to fraud, liquidity stress, and financial risk under real-world constraints.",
  },
  {
    title: "Compliance & Regulation",
    icon: "⚖️",
    description: "Strengthen policy response and regulatory decision-making with practical simulations.",
  },
  {
    title: "Trust & Reputation",
    icon: "📣",
    description: "Handle media crises, stakeholder pressure, and reputation-sensitive moments with confidence.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "We clarify your goals, audience, and delivery needs before any design or build starts.",
  },
  {
    step: "02",
    title: "Design",
    description: "We shape the experience, map the flow, and create an interface that feels premium and intuitive.",
  },
  {
    step: "03",
    title: "Build",
    description: "We implement the platform, content, and logic with a focus on speed, quality, and responsiveness.",
  },
  {
    step: "04",
    title: "Launch",
    description: "We test thoroughly, refine the experience, and help you go live with confidence.",
  },
];

const platformBenefits = [
  "Scenario-driven learning with consequence-based choices",
  "Dynamic scoring, replay mode, and learner feedback summaries",
  "Cloud-ready, browser-based access across desktop and mobile",
  "Built for education, training, and organisational resilience",
];

const proofPoints = [
  {
    title: "Built for serious use",
    description:
      "The experience is designed for institutions, training providers, and organisations that need more than a brochure site.",
  },
  {
    title: "Designed to feel premium",
    description:
      "Brand direction, pacing, and layout are structured to make the company look credible, modern, and high value.",
  },
  {
    title: "Made to convert",
    description:
      "The page drives visitors toward enquiry, discovery calls, and product conversations instead of dead-end browsing.",
  },
];

export default function Home() {
  return (
    <div className="site-root">
      <SiteHeader />

      <main id="top">
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Digital Solutions • Nigeria</span>
              <h1 className="hero-title">
                Build. <span>Simulate.</span>
                <br />
                Innovate with confidence.
              </h1>
              <p className="hero-text">
                Firmas Digital Solutions creates premium web platforms, interactive simulations,
                and AI-supported digital tools for organisations, institutions, and training
                programmes that want real impact.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="button primary">
                  Start a Project
                </a>
                <a href="#platform" className="button secondary">
                  See the Platform
                </a>
              </div>

              <div className="metric-grid">
                {[
                  ["7–8", "Weeks delivery"],
                  ["5+", "Scenario modules"],
                  ["100%", "Browser-based"],
                  ["AI", "Feedback ready"],
                ].map(([value, label]) => (
                  <div key={label} className="metric-card">
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <div className="hero-mini-proof">
                <div className="mini-proof-card">
                  <strong>Strategy-led</strong>
                  <span>Clearer structure for better client conversion.</span>
                </div>
                <div className="mini-proof-card">
                  <strong>Responsive-first</strong>
                  <span>Designed to hold together across mobile, tablet, and desktop.</span>
                </div>
              </div>
            </div>

            <div className="simulation-card">
              <div className="simulation-top">
                <div className="window-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="simulation-label">Risk Simulation</span>
              </div>

              <div className="simulation-alert">
                <p>Active scenario</p>
                A critical security vulnerability has been detected in your financial system. The
                response window is narrowing. What should your team do first?
              </div>

              <div className="choice-list">
                <div className="choice-item">A. Isolate affected servers immediately</div>
                <div className="choice-item active">B. Notify the incident response team</div>
                <div className="choice-item">C. Continue monitoring and assess further</div>
              </div>

              <div className="performance-box">
                <div className="performance-row">
                  <span>Performance</span>
                  <strong>72%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            {[
              ["Interactive", "Decision-based experiences"],
              ["Premium", "Design and delivery"],
              ["Mobile-First", "Responsive across screens"],
              ["Functional", "Built to convert enquiries"],
            ].map(([title, desc]) => (
              <div key={title} className="trust-card">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="page-section">
          <div className="container">
            <span className="eyebrow">What we do</span>
            <div className="section-heading-row">
              <div>
                <h2 className="section-title">Digital products built for real-world impact</h2>
                <p className="section-copy">
                  We build modern digital experiences that teach, train, inform, and help
                  organisations operate more effectively.
                </p>
              </div>
              <p className="section-side-note">
                Every section is designed to feel sharper, more premium, and more useful than the
                original concept while staying fast and mobile friendly.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service, index) => (
                <article key={service.title} className="service-card">
                  <p className="service-index">0{index + 1}</p>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="platform" className="page-section platform-section">
          <div className="container platform-grid">
            <div>
              <span className="eyebrow">Flagship platform</span>
              <h2 className="section-title">Risk management simulations that feel immersive</h2>
              <p className="section-copy">
                Our platform helps learners and teams practise high-stakes decisions in realistic,
                structured environments with measurable feedback.
              </p>

              <ul className="benefit-list">
                {platformBenefits.map((benefit) => (
                  <li key={benefit}>
                    <span>✓</span>
                    <div>{benefit}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="use-case-panel">
              <span className="eyebrow">Use cases</span>
              <div className="use-case-stack">
                {[
                  ["Academic programmes", "Universities and business schools teaching leadership, governance, and risk."],
                  ["Professional training", "Corporate learning teams and HR units building resilience and readiness."],
                  ["Organisational development", "NGOs, institutions, and agencies preparing teams for real crisis response."],
                ].map(([title, desc], index) => (
                  <div key={title} className={`use-case-card ${index === 0 ? "accent-orange" : index === 1 ? "accent-green" : ""}`}>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="scenarios" className="page-section section-panel">
          <div className="container">
            <span className="eyebrow">Scenario library</span>
            <h2 className="section-title">Five practical risk environments</h2>
            <p className="section-copy narrow-copy">
              Each scenario is built to reflect real organisational pressure points, from the
              boardroom to operational field teams.
            </p>

            <div className="scenario-grid">
              {scenarios.map((scenario) => (
                <article key={scenario.title} className="scenario-card">
                  <div className="scenario-icon">{scenario.icon}</div>
                  <h3>{scenario.title}</h3>
                  <p>{scenario.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="page-section">
          <div className="container">
            <span className="eyebrow">How we work</span>
            <h2 className="section-title">Structured delivery from idea to launch</h2>
            <p className="section-copy narrow-copy">
              A clear process keeps the project aligned, transparent, and ready for launch across all
              major screen sizes.
            </p>

            <div className="process-grid">
              {processSteps.map((item) => (
                <article key={item.step} className="process-card">
                  <div className="process-badge">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section compact-top">
          <div className="container">
            <div className="section-heading-row proof-heading-row">
              <div>
                <span className="eyebrow">Why this works</span>
                <h2 className="section-title">A sharper site with stronger trust signals</h2>
              </div>
              <p className="section-side-note">
                This version moves the site away from a flat template feel and closer to a
                polished product-led brand experience.
              </p>
            </div>

            <div className="proof-grid">
              {proofPoints.map((item) => (
                <article key={item.title} className="proof-card">
                  <div className="proof-accent" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section compact-top">
          <div className="container">
            <div className="cta-banner">
              <div>
                <span className="eyebrow">Tailored approach</span>
                <h3>No generic pricing table — just the right solution for your goals.</h3>
                <p>
                  We removed the fixed-price section and replaced it with a stronger
                  consultation-led call to action so the site feels more premium and conversion
                  focused.
                </p>
              </div>
              <a href="#contact" className="button primary">
                Book a Discovery Call
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="page-section">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow">Get in touch</span>
              <h2 className="section-title">Let’s build something that feels premium</h2>
              <p className="section-copy">
                Share your idea, timeline, or goals and we’ll help scope the right digital product
                for your organisation.
              </p>

              <div className="info-stack">
                {[
                  ["Email", "hello@firmasdigitalsolutions.ng"],
                  ["Location", "Nigeria"],
                  ["Response time", "Within 24 hours"],
                ].map(([label, value]) => (
                  <div key={label} className="info-card">
                    <small>{label}</small>
                    <p>{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-row">
          <div className="logo-mark">
            FIRMAS<span>.</span>NG
          </div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#platform">Platform</a>
            <a href="#contact">Contact</a>
          </div>
          <p>© 2026 Firmas Digital Solutions</p>
        </div>
      </footer>
    </div>
  );
}
