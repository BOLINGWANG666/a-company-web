import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X
} from "lucide-react";
import MotionDirector from "./MotionDirector.jsx";
import {
  applications,
  chemistryExample,
  company,
  navLinks,
  processStages,
  qualityProperties
} from "./siteContent.js";

function normalizeRoute(route = "/") {
  const withoutFile = route
    .replace(/index\.html$/, "")
    .replace(/\.html$/, "")
    .replace(/\/+$/, "");
  return withoutFile || "/";
}

function Brand() {
  return (
    <a className="brand" href="/" aria-label={`${company.shortName} home`}>
      <span className="brand__mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="brand__name">
        <strong>Hainan Wula</strong>
        <small>Quartz Materials</small>
      </span>
    </a>
  );
}

function Header({ route }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="primary-navigation"
          className={`primary-nav${isOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={route === link.href ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
          <a className="nav-enquiry" href="mailto:1061703357@qq.com">
            Request a quote
            <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top page-width">
        <div className="site-footer__statement">
          <Brand />
          <p>High-purity quartz materials for demanding industrial applications.</p>
        </div>
        <div className="site-footer__links">
          <div>
            <h2>Explore</h2>
            <a href="/products">Products</a>
            <a href="/technology">Technology</a>
            <a href="/applications">Applications</a>
          </div>
          <div>
            <h2>Contact</h2>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            <a
              href={`https://wa.me/${company.whatsappHref}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {company.whatsapp}
            </a>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom page-width">
        <p>© {new Date().getFullYear()} {company.name}</p>
        <p>{company.address}</p>
      </div>
    </footer>
  );
}

function PrimaryLink({ href, children, dark = false }) {
  return (
    <a className={`button button--primary${dark ? " button--light" : ""}`} href={href}>
      {children}
      <ArrowRight aria-hidden="true" />
    </a>
  );
}

function SecondaryLink({ href, children }) {
  return (
    <a className="button button--secondary" href={href}>
      {children}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <img
        className="home-hero__image"
        src="/assets/img/1.webp"
        alt="Quartz material moving through an industrial processing facility"
        fetchPriority="high"
      />
      <div className="home-hero__wash" />
      <div className="home-hero__content page-width">
        <p className="hero-intro">Low-iron quartz material supply from China</p>
        <h1 id="home-title">Purity engineered for demanding production.</h1>
        <p className="home-hero__summary">
          Integrated processing, controlled specifications and dependable supply for
          specialty glass, photovoltaic, quartz and electronics applications.
        </p>
        <div className="button-row">
          <PrimaryLink href="/products" dark>Explore products</PrimaryLink>
          <a className="button button--ghost" href="/contact">
            Discuss a specification
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#capabilities">
        <span>Explore capability</span>
        <span aria-hidden="true" />
      </a>
    </section>
  );
}

function CapabilityBento() {
  return (
    <section className="chapter chapter--light" id="capabilities" aria-labelledby="capability-title">
      <div className="page-width">
        <div className="chapter-heading">
          <h2 id="capability-title">Control from mineral selection to delivery.</h2>
          <p>
            Research, processing, quality verification, sales and logistics are treated
            as one continuous material system.
          </p>
        </div>
        <div className="capability-bento">
          <article className="bento-feature">
            <img
              src="/assets/img/5.webp"
              alt="Quartz sand handling and storage at the production site"
              loading="lazy"
            />
            <div className="bento-feature__copy">
              <h3>Integrated operations</h3>
              <p>
                Magnetic separation, washing, controlled purification, drying,
                calcination and grading support consistent supply across requirements.
              </p>
              <a href="/technology">
                See the process <ChevronRight aria-hidden="true" />
              </a>
            </div>
          </article>
          <article className="bento-fact bento-fact--blue">
            <p className="fact-value">&gt;99.9%</p>
            <h3>SiO₂ purity capability</h3>
            <p>Low-iron grades can reach Fe levels as low as 30 ppm.</p>
          </article>
          <article className="bento-fact bento-fact--ink">
            <p className="fact-value">450k t</p>
            <h3>Annual raw-material reserve</h3>
            <p>Supported by approximately 5,000 tons of finished-goods inventory.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function CapabilityMarquee() {
  const items = [
    "Specialty glass",
    "Quartz tubes",
    "Photovoltaic glass",
    "Engineered slabs",
    "Optical instruments",
    "Electronics"
  ];

  return (
    <div className="marquee" aria-label={`Applications include ${items.join(", ")}`}>
      {[0, 1].map((group) => (
        <div className="marquee__group" aria-hidden="true" key={group}>
          {items.map((item) => (
            <span key={`${group}-${item}`}>
              {item}
              <i />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function ApplicationAccordion() {
  const [active, setActive] = useState(0);

  return (
    <section className="chapter chapter--ink" aria-labelledby="applications-title">
      <div className="page-width">
        <div className="chapter-heading chapter-heading--inverse">
          <h2 id="applications-title">One material, distinctly different demands.</h2>
          <p>
            Choose an application to see where purity, particle control and stability
            matter most.
          </p>
        </div>
        <div className="application-accordion">
          {applications.map((application, index) => (
            <button
              className={`application-panel${active === index ? " is-active" : ""}`}
              type="button"
              key={application.title}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
            >
              <img src={application.image} alt={application.alt} loading="lazy" />
              <span className="application-panel__shade" />
              <span className="application-panel__index">{String(index + 1).padStart(2, "0")}</span>
              <span className="application-panel__copy">
                <strong>{application.title}</strong>
                <span>{application.summary}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="chapter-action">
          <PrimaryLink href="/applications" dark>Review application fit</PrimaryLink>
        </div>
      </div>
    </section>
  );
}

function WordReveal() {
  const statement =
    "Reliable quartz supply is not a single purity number. It is control over the mineral, the process, the inspection and every delivery that follows.";

  return (
    <section className="material-statement js-word-reveal" aria-labelledby="material-title">
      <div className="page-width material-statement__inner">
        <div className="inline-material" aria-hidden="true">
          <img src="/assets/img/2.webp" alt="" loading="lazy" />
        </div>
        <h2 id="material-title" className="visually-hidden">Reliable quartz supply</h2>
        <p className="visually-hidden">{statement}</p>
        <p className="material-statement__words" aria-hidden="true">
          {statement.split(" ").map((word, index) => (
            <span className="js-reveal-word" key={`${word}-${index}`}>{word} </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function ProcessSection() {
  const stageImages = ["3.webp", "4.webp", "12.webp", "13.webp", "14.webp"];

  return (
    <section className="process-chapter js-process-section" aria-labelledby="process-title">
      <div className="page-width process-chapter__grid">
        <div className="process-chapter__intro js-process-pin">
          <p>Process control</p>
          <h2 id="process-title">From selected quartz to verified grade.</h2>
          <a href="/technology">
            Review technology and quality <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className="process-stages">
          {processStages.map((stage, index) => (
            <article className="process-stage js-process-stage" key={stage.title}>
              <div className="process-stage__image">
                <img
                  src={`/assets/img/${stageImages[index]}`}
                  alt={`Quartz processing stage: ${stage.title.toLowerCase()}`}
                  loading="lazy"
                />
              </div>
              <div className="process-stage__copy">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
                <ul>
                  {stage.steps.map((step) => <li key={step}>{step}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnquiryBand({ heading = "Bring us the specification. We will discuss the material." }) {
  return (
    <section className="enquiry-band" aria-labelledby="enquiry-title">
      <div className="page-width enquiry-band__inner">
        <h2 id="enquiry-title">{heading}</h2>
        <p>
          Share the target application, purity, impurity limits, particle range,
          sample requirement and expected volume.
        </p>
        <div className="button-row">
          <PrimaryLink href={`mailto:${company.email}`} dark>Email sales</PrimaryLink>
          <a
            className="button button--ghost"
            href={`https://wa.me/${company.whatsappHref}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp enquiry
          </a>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <HomeHero />
      <CapabilityBento />
      <CapabilityMarquee />
      <ApplicationAccordion />
      <WordReveal />
      <ProcessSection />
      <EnquiryBand />
    </>
  );
}

function PageHero({ title, summary, image, alt }) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <img src={image} alt={alt} fetchPriority="high" />
      <div className="page-hero__shade" />
      <div className="page-width page-hero__content">
        <h1 id="page-title">{title}</h1>
        <p>{summary}</p>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        title="Built around material consistency."
        summary="An integrated quartz business connecting research, processing, quality control, commercial support and logistics."
        image="/assets/img/5.webp"
        alt="Quartz sand production and storage operations"
      />
      <section className="chapter chapter--light">
        <div className="page-width split-story">
          <div>
            <h2>A practical partner for high-demand applications.</h2>
          </div>
          <div className="prose">
            <p>
              Hainan Wula focuses on low-iron quartz sand and related high-purity
              materials for glass processing, photovoltaic, quartz and advanced
              electronics applications.
            </p>
            <p>
              The operating model brings magnetic separation, washing, controlled
              purification, drying, calcination, grading and logistics into a connected
              workflow. Strategic technical cooperation extends that capability for
              demanding quartz tube, crucible-layer and semiconductor-related needs.
            </p>
          </div>
        </div>
      </section>
      <section className="proof-band" aria-label="Company capability highlights">
        <div className="page-width proof-band__grid">
          <div><strong>&gt;99.9%</strong><span>SiO₂ capability</span></div>
          <div><strong>30 ppm</strong><span>Fe as low as</span></div>
          <div><strong>450k t</strong><span>annual raw-material reserve</span></div>
          <div><strong>5,000 t</strong><span>finished-goods inventory</span></div>
        </div>
      </section>
      <section className="chapter chapter--ice">
        <div className="page-width values-layout">
          <h2>Progress measured by customer value.</h2>
          <div>
            <p>
              The company aims to expand application research and build long-term trust
              through stable material performance, responsible operations and direct
              technical support.
            </p>
            <ul className="check-list">
              <li><Check aria-hidden="true" />Customer-led product development</li>
              <li><Check aria-hidden="true" />Long-term technical capability building</li>
              <li><Check aria-hidden="true" />Responsible industry development</li>
            </ul>
          </div>
        </div>
      </section>
      <EnquiryBand heading="Evaluate Hainan Wula for your next quartz requirement." />
    </>
  );
}

function ProductsPage() {
  const productFamilies = [
    {
      title: "Low-iron glass grades",
      text: "For glass applications where clarity, color control, stability and a dependable particle distribution are critical.",
      image: "11.webp"
    },
    {
      title: "Quartz tube grades",
      text: "Purified feedstock developed for tube-drawing performance and demanding thermal, optical and electrical properties.",
      image: "12.webp"
    },
    {
      title: "High-purity application grades",
      text: "Material pathways for crucible-layer, photovoltaic and semiconductor-related applications, matched to an agreed specification.",
      image: "13.webp"
    }
  ];

  return (
    <>
      <PageHero
        title="Quartz grades shaped by the application."
        summary="Low-iron and high-purity material supplied against the performance, impurity and particle-size requirements of the end use."
        image="/assets/img/11.webp"
        alt="Processed quartz sand showing controlled grain size and color"
      />
      <section className="chapter chapter--light">
        <div className="page-width product-intro">
          <div>
            <h2>Start with the target, not a generic grade.</h2>
            <p>
              Product selection begins with application, target chemistry, particle
              distribution, validation method and delivery volume.
            </p>
            <SecondaryLink href="/contact">Discuss your requirement</SecondaryLink>
          </div>
          <dl className="spec-sheet">
            <div><dt>Material</dt><dd>High-purity silica / quartz sand</dd></div>
            <div><dt>Purity capability</dt><dd>SiO₂ &gt; 99.9%</dd></div>
            <div><dt>Low-iron capability</dt><dd>Fe as low as 30 ppm</dd></div>
            <div><dt>Processing</dt><dd>Integrated separation, washing, purification and grading</dd></div>
            <div><dt>Supply format</dt><dd>Multiple grades aligned to customer requirements</dd></div>
          </dl>
        </div>
      </section>
      <section className="product-bands" aria-label="Product families">
        {productFamilies.map((product, index) => (
          <article className="product-band" key={product.title}>
            <div className="product-band__media">
              <img
                src={`/assets/img/${product.image}`}
                alt={`${product.title} quartz material`}
                loading="lazy"
              />
            </div>
            <div className="product-band__copy">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{product.title}</h2>
              <p>{product.text}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="chapter chapter--ice">
        <div className="page-width values-layout">
          <h2>What buyers can evaluate with us.</h2>
          <ul className="requirement-list">
            <li>Target oxide and trace-element limits</li>
            <li>Particle-size range and distribution</li>
            <li>Application-specific performance needs</li>
            <li>Sampling and qualification approach</li>
            <li>Volume, packaging and delivery planning</li>
          </ul>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}

function TechnologyPage() {
  const detailedSteps = [
    "Crush selected quartz into a controlled feed",
    "Wash and separate targeted impurities",
    "Apply controlled acid purification",
    "Rinse to remove treatment residues",
    "Air-dry the prepared material",
    "Calcine under defined conditions",
    "Complete secondary purification where required",
    "Filter the treated material",
    "Grind to the target range",
    "Filter residual solution",
    "Water-quench the material",
    "Rinse with deionized water",
    "Dry, grade and inspect the finished quartz"
  ];

  return (
    <>
      <PageHero
        title="Quality is built through the whole process."
        summary="A connected production and inspection system helps control impurity, particle size and batch consistency from raw mineral to finished quartz."
        image="/assets/img/4.webp"
        alt="Industrial equipment used in quartz material processing"
      />
      <section className="chapter chapter--light">
        <div className="page-width technology-layout">
          <div className="technology-layout__intro">
            <h2>A disciplined production sequence.</h2>
            <p>
              The exact process route depends on the starting material and target
              specification. Chemical treatment is conducted only within controlled
              industrial systems and safety protocols.
            </p>
          </div>
          <ol className="process-list">
            {detailedSteps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="flow-figure">
        <div className="page-width">
          <figure>
            <img src="/assets/img/flow.webp" alt="Quartz material quality management flow" loading="lazy" />
            <figcaption>Quality management follows material from inputs and equipment through production, verification, release and customer feedback.</figcaption>
          </figure>
        </div>
      </section>
      <section className="chapter chapter--ice">
        <div className="page-width quality-grid">
          <div>
            <h2>Example technical properties</h2>
            <p>Illustrative values from the current company specification. Final acceptance values must be agreed for each product and application.</p>
          </div>
          <dl className="quality-list">
            {qualityProperties.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="chemistry-panel">
            <h3>Example chemistry</h3>
            <dl>
              {chemistryExample.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <EnquiryBand heading="Define the quality target before production begins." />
    </>
  );
}

function ApplicationsPage() {
  return (
    <>
      <PageHero
        title="Material performance in the finished product."
        summary="Quartz selection is guided by what the glass, tube, slab, photovoltaic or optical product needs to achieve."
        image="/assets/img/111.webp"
        alt="Specialty glass application using refined quartz material"
      />
      <section className="application-stories chapter--light">
        <div className="page-width">
          {applications.map((application, index) => (
            <article className="application-story" key={application.title}>
              <div className="application-story__media">
                <img src={application.image} alt={application.alt} loading="lazy" />
              </div>
              <div className="application-story__copy">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{application.title}</h2>
                <p>{application.summary}</p>
                <p>{application.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <EnquiryBand heading="Match the quartz to the application, not the other way around." />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        title="A direct conversation about your specification."
        summary="Tell us the application, target material values, sample needs and delivery plan. Our team will respond through your chosen channel."
        image="/assets/img/2.webp"
        alt="Close view of clean quartz sand ready for specification review"
      />
      <section className="chapter chapter--light">
        <div className="page-width contact-layout">
          <div className="contact-layout__intro">
            <h2>Contact {company.contact}</h2>
            <p>
              This website does not collect or store enquiry data. Email, telephone and
              WhatsApp links open the corresponding service directly.
            </p>
          </div>
          <div className="contact-methods">
            <a href={`mailto:${company.email}`}>
              <Mail aria-hidden="true" />
              <span><small>Email</small><strong>{company.email}</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={`tel:${company.phoneHref}`}>
              <Phone aria-hidden="true" />
              <span><small>Telephone</small><strong>{company.phone}</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href={`https://wa.me/${company.whatsappHref}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span><small>WhatsApp</small><strong>{company.whatsapp}</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <div>
              <MapPin aria-hidden="true" />
              <span><small>Location</small><strong>{company.address}</strong></span>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-prep">
        <div className="page-width contact-prep__grid">
          <h2>Useful details to include</h2>
          <ol>
            <li><span>01</span>End application and manufacturing process</li>
            <li><span>02</span>Target chemistry and impurity limits</li>
            <li><span>03</span>Particle-size requirement</li>
            <li><span>04</span>Sampling, packaging and expected volume</li>
            <li><span>05</span>Destination and delivery timing</li>
          </ol>
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="page-width">
        <p>404</p>
        <h1>This page is not part of the material route.</h1>
        <PrimaryLink href="/">Return home</PrimaryLink>
      </div>
    </section>
  );
}

const pageByRoute = {
  "/": HomePage,
  "/about": AboutPage,
  "/products": ProductsPage,
  "/technology": TechnologyPage,
  "/applications": ApplicationsPage,
  "/contact": ContactPage
};

export default function App({ route = "/" }) {
  const currentRoute = normalizeRoute(route);
  const Page = pageByRoute[currentRoute] || NotFoundPage;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header route={currentRoute} />
      <main id="main-content" className="site-main">
        <Page />
      </main>
      <Footer />
      <MotionDirector route={currentRoute} />
    </>
  );
}
