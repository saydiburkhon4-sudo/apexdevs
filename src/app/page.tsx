import { getPortfolioItems, getServices, getSettings, getStats, renderHeadline, splitTags } from "@/lib/content";
import { ServiceIcon } from "@/lib/icons";
import { SiteNav } from "@/components/site/SiteNav";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { PageViewTracker } from "@/components/site/PageViewTracker";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [settings, services, stats, portfolio] = await Promise.all([
    getSettings(),
    getServices(),
    getStats(),
    getPortfolioItems(),
  ]);

  const marquee = settings.marqueeItems.split("|").filter(Boolean);
  const marqueeLoop = [...marquee, ...marquee];

  const styleVars = {
    "--accent": settings.accentColor,
    "--bg": settings.backgroundColor,
  } as React.CSSProperties;

  return (
    <div className="site-shell" style={styleVars}>
      <PageViewTracker />
      <SiteNav ctaLabel={settings.navCtaLabel} />

      <section id="hero">
        <div className="hero-grid-bg" />
        <div className="hero-glow" />
        <p className="hero-eyebrow">{settings.heroEyebrow}</p>
        <h1
          className="hero-headline"
          dangerouslySetInnerHTML={{ __html: renderHeadline(settings.heroHeadline) }}
        />
        <p className="hero-sub">{settings.heroSub}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            {settings.heroPrimaryLabel} <span>→</span>
          </a>
          <a href="#portfolio" className="btn-secondary">
            {settings.heroSecondaryLabel}{" "}
            <span style={{ color: "var(--accent)" }}>↓</span>
          </a>
        </div>
        <div className="hero-scroll-hint">
          <span className="scroll-line" /> Scroll to explore
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {marqueeLoop.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
              <span className="marquee-dot" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="services">
        <Reveal className="services-header">
          <div>
            <p className="section-label">{settings.servicesLabel}</p>
            <h2
              className="section-title"
              dangerouslySetInnerHTML={{ __html: renderHeadline(settings.servicesTitle) }}
            />
          </div>
          <p className="services-desc">{settings.servicesDesc}</p>
        </Reveal>
        <div className="services-grid">
          {services.map((svc, i) => (
            <Reveal key={svc.id} delay={(i % 3) as 0 | 1 | 2} className="service-card">
              <p className="service-num">{svc.number}</p>
              <ServiceIcon iconKey={svc.iconKey} />
              <h3 className="service-name">{svc.name}</h3>
              <p className="service-desc">{svc.description}</p>
              <div className="service-tags">
                {splitTags(svc.tags).map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="stats-band">
        {stats.map((s, i) => (
          <Reveal key={s.id} delay={(i % 4) as 0 | 1 | 2 | 3} className="stat-item">
            <div className="stat-num">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </Reveal>
        ))}
      </div>

      <section id="portfolio">
        <Reveal className="portfolio-header">
          <div>
            <p className="section-label">{settings.portfolioLabel}</p>
            <h2 className="section-title">{settings.portfolioTitle}</h2>
          </div>
          <a href="#contact" className="portfolio-link">
            All case studies →
          </a>
        </Reveal>
        <div className="portfolio-grid">
          {portfolio.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 2) as 0 | 1}
              className={`portfolio-card${item.featured ? " featured" : ""}`}
            >
              {item.linkUrl && (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.title}`}
                  className="portfolio-link-overlay"
                />
              )}
              <div className="portfolio-thumb">
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.imageUrl} alt={item.title} className="thumb-image" />
                ) : (
                  <>
                    <div className="thumb-pattern" />
                    <span className="thumb-label">[ {item.title} ]</span>
                  </>
                )}
              </div>
              <div className="portfolio-info">
                <div>
                  <div className="portfolio-title">{item.title}</div>
                  <div className="portfolio-meta">{item.meta}</div>
                </div>
                <div className="portfolio-arrow">↗</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact">
        <div className="contact-inner">
          <p className="section-label" style={{ textAlign: "center" }}>
            {settings.contactLabel}
          </p>
          <Reveal as="h2" className="contact-title">
            <span
              dangerouslySetInnerHTML={{ __html: renderHeadline(settings.contactTitle) }}
            />
          </Reveal>
          <Reveal as="p" className="contact-sub">
            {settings.contactSub}
          </Reveal>
          <ContactForm />
        </div>
      </section>

      <footer className="site-footer">
        <a href="#" className="footer-logo">
          apex<span>devs</span>
          <span style={{ color: "var(--accent)" }}>.</span>
        </a>
        <ul className="footer-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <span className="footer-copy">{settings.footerCopy}</span>
      </footer>
    </div>
  );
}
