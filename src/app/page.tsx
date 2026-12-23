import Image from "next/image";
import { Header } from "@/components/Header";
import { InquiryForm } from "@/components/InquiryForm";

const SERVICES = [
  {
    number: "01",
    title: "Private AI Agent Teams",
    body: "Custom multi-agent setups built inside your own account to handle routine admin, lead follow-up, scheduling, inbox triage, and daily operations — with human approval before anything goes out to customers.",
  },
  {
    number: "02",
    title: "Modern Branding & Websites",
    body: "Clean logos, color palettes, letterheads, and fast, mobile-first websites for trades and local service businesses that want to look as sharp online as their work is in the field.",
  },
  {
    number: "03",
    title: "Ongoing Care & Monitoring",
    body: "Monthly support that keeps agent teams tuned and folds light website updates right in, so owners never have to chase a separate web agency.",
  },
];

const VALUES = [
  {
    title: "Built for the Trades, Not Silicon Valley",
    body: "The work starts with how a shop, crew, or local office actually runs — not with a trend deck.",
  },
  {
    title: "Craft First, Tech Second",
    body: "The craft stays the point. The systems are there to protect time, follow-through, and reputation.",
  },
  {
    title: "Built to Hold Weight",
    body: "Clear setups, plain walkthroughs, and support that is meant to last past the first week.",
  },
  {
    title: "Ownership Stays Yours",
    body: "Accounts, domains, and data stay in your name. You can see what was built and keep it.",
  },
];

const STEPS = [
  {
    number: "1",
    title: "Plainspoken Discovery Call",
    body: "Twenty minutes, zero pressure. We identify the biggest admin headaches and whether an agent team, a sharper brand, or both would actually help.",
  },
  {
    number: "2",
    title: "Hands-On Build in Your Own Accounts",
    body: "The AI team, branding, and/or website are built cleanly in accounts you control, with walkthroughs so you know what each piece does.",
  },
  {
    number: "3",
    title: "Go-Live & Optional Ongoing Care",
    body: "You keep full ownership. Add monthly care if you want ongoing tuning and light site updates after launch.",
  },
];

type Package = {
  name: string;
  founding: string;
  standard: string;
  detail: string;
};

const AGENT_PACKAGES: Package[] = [
  {
    name: "Starter Ops Team",
    founding: "$1,500",
    standard: "$2,500",
    detail: "A focused agent team for inbox triage, lead follow-up, and scheduling.",
  },
  {
    name: "Full Operations Suite",
    founding: "$2,750",
    standard: "$4,000",
    detail: "A broader team for daily operations, with approval steps before anything reaches a customer.",
  },
];

const BRAND_PACKAGES: Package[] = [
  {
    name: "Brand Refresh",
    founding: "$500",
    standard: "$850",
    detail: "Logo, color palette, and letterhead cleaned up for a sharper first impression.",
  },
  {
    name: "Small Business Website",
    founding: "$1,000",
    standard: "$1,750",
    detail: "A fast, mobile-first site of 3–5 pages for a trade or local service business.",
  },
  {
    name: "Brand + Website Combo",
    founding: "$1,350",
    standard: "$2,250",
    detail: "Brand refresh and website together, so the look and the site match.",
  },
];

const BUNDLES: Package[] = [
  {
    name: "Starter Launch Bundle",
    founding: "$2,500",
    standard: "$3,950",
    detail: "Starter Ops Team plus brand and website, launched as one job.",
  },
  {
    name: "Full Upgrade Bundle",
    founding: "$3,750",
    standard: "$5,500",
    detail: "Full Operations Suite plus brand and website for a complete reset.",
  },
];

const RETAINERS: Package[] = [
  {
    name: "Care & Monitoring",
    founding: "$250/mo",
    standard: "$350/mo",
    detail: "Keep the agent team tuned, with light website updates included.",
  },
  {
    name: "Active Ops Partner",
    founding: "$500/mo",
    standard: "$650/mo",
    detail: "Closer monthly partnership for owners who want the systems watched and adjusted.",
  },
];

function PackageGroup({
  title,
  packages,
}: {
  title: string;
  packages: Package[];
}) {
  return (
    <div className="package-group">
      <h3>{title}</h3>
      <div className={`package-grid cols-${Math.min(packages.length, 3)}`}>
        {packages.map((item) => (
          <article className="package-card" key={item.name}>
            <h4>{item.name}</h4>
            <p className="price">
              <span>{item.founding}</span>
              <small>Founding</small>
            </p>
            <p className="standard">Standard {item.standard}</p>
            <p className="package-detail">{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="wrap hero-inner">
            <Image
              className="hero-logo"
              src="/logo-full.png"
              alt="Stonebridge AI Solutions"
              width={420}
              height={189}
              priority
            />
            <p className="eyebrow">Practical AI for trades &amp; small business</p>
            <h1>Modern AI operations for hardworking trades and small businesses — without the hype.</h1>
            <p className="lede">
              Private, human-approved AI agent teams, clean branding and websites, and reliable
              ongoing support. Built in the accounts you already own, so the craft stays yours.
            </p>
            <div className="hero-actions">
              <a className="btn btn-brass" href="#contact">
                Start a Conversation
              </a>
              <a className="btn btn-outline" href="#pricing">
                View Packages
              </a>
            </div>
            <ul className="trust-strip">
              <li>100% Client-Owned Accounts</li>
              <li>Human-Approved Actions</li>
              <li>Plainspoken Pricing, Zero Lock-In</li>
            </ul>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">What we build</p>
              <h2>Systems that take the busywork, and leave the craft alone.</h2>
              <p>
                Stonebridge AI Solutions helps trades and local service businesses put modern
                operations in place without turning the shop over to a black box.
              </p>
            </div>
            <div className="service-grid">
              {SERVICES.map((service) => (
                <article className="service-card" key={service.title}>
                  <p className="card-number">{service.number}</p>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-mist" id="pricing">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Pricing &amp; packages</p>
              <h2>Clear numbers. Founding rates for the first referral clients.</h2>
              <p>
                Founding and referral rates are available for the first 3–5 referral clients in
                exchange for honest feedback and a brief testimonial. Standard rates are listed
                beside each package.
              </p>
            </div>

            <PackageGroup title="AI Agent Team Setup" packages={AGENT_PACKAGES} />
            <PackageGroup title="Branding & Website Add-Ons" packages={BRAND_PACKAGES} />
            <PackageGroup title="All-In Launch Bundles" packages={BUNDLES} />
            <PackageGroup title="Monthly Retainers" packages={RETAINERS} />

            <aside className="terms-note">
              <p>
                <strong>Terms.</strong> Projects are billed 50% upfront and 50% at go-live. You pay
                your own AI subscription, domain, and hosting directly on your own card. You always
                own your accounts and data.
              </p>
              <p>Monthly retainers include light website updates.</p>
            </aside>
          </div>
        </section>

        <section className="section" id="story">
          <div className="wrap story-grid">
            <div>
              <p className="eyebrow">Why Stonebridge</p>
              <h2>One foot in the trades. The other in modern AI.</h2>
              <blockquote>
                I grew up working alongside my grandfather in his construction business, and
                I&apos;ve never lost my respect or heart for the people who keep the real world
                running. Today I live with one foot in that world and the other in modern AI. I
                started Stonebridge AI Solutions for one reason: to bridge hardworking trades and
                small businesses into the AI-driven economy—not by replacing the craft, but by
                giving owners the systems they need to stay sharp, stay relevant, and thrive in
                what comes next.
              </blockquote>
              <p className="story-signoff">
                <strong>Brent Fitzgerald</strong>
                <span>Founder, Stonebridge AI Solutions</span>
              </p>
            </div>
            <div className="value-grid">
              {VALUES.map((value) => (
                <article className="value-card" key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-navy" id="how-it-works">
          <div className="wrap">
            <div className="section-head light">
              <p className="eyebrow">How it works</p>
              <h2>Three straightforward steps.</h2>
            </div>
            <ol className="steps">
              {STEPS.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-card">
              <p className="eyebrow">Get in touch</p>
              <h2>Start with a plain conversation.</h2>
              <p>
                Tell Brent what is eating the week. He will say plainly whether Stonebridge is a
                fit.
              </p>
              <div className="contact-person">
                <strong>Brent Fitzgerald</strong>
                <span>Founder</span>
              </div>
              <ul className="contact-list">
                <li>
                  <a href="tel:+19184428438">(918) 442-8438</a>
                </li>
                <li>
                  <a href="mailto:brent@stonebridgeaisolutions.com">
                    brent@<wbr />stonebridgeaisolutions.com
                  </a>
                </li>
                <li>
                  <a href="https://stonebridgeaisolutions.com">stonebridgeaisolutions.com</a>
                </li>
              </ul>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Image src="/logo-full.png" alt="Stonebridge AI Solutions" width={240} height={108} />
            <p>Bridging the trades into the AI economy.</p>
          </div>
          <div className="footer-links">
            <a href="tel:+19184428438">(918) 442-8438</a>
            <a href="mailto:brent@stonebridgeaisolutions.com">
              brent@<wbr />stonebridgeaisolutions.com
            </a>
            <a href="https://stonebridgeaisolutions.com">stonebridgeaisolutions.com</a>
          </div>
        </div>
        <div className="wrap footer-base">
          <p>© 2026 Stonebridge AI Solutions</p>
        </div>
      </footer>
    </>
  );
}
