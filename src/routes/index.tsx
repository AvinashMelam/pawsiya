import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Droplets,
  Feather,
  Flower2,
  Layers3,
  Leaf,
  Menu,
  Plus,
  Shovel,
  Sparkles,
  Wind,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo, ParallaxImage, Pouch, Reveal } from "@/components/brand";
import { LitterDemo } from "@/components/litter-demo";
import { features, product } from "@/lib/product";
import relaxedCat from "@/assets/relaxed-cat.jpg";
import kitten from "@/assets/kitten.jpg";
import fluffyCat from "@/assets/fluffy-cat.jpg";
import heroCat from "@/assets/hero-cat.jpg";
import homeCat from "@/assets/cat-home.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PAWSIYA — Pure Comfort. Cleaner Spaces. Happier Cats." },
      {
        name: "description",
        content:
          "Discover PAWSIYA Premium Bentonite Cat Litter. Natural sodium bentonite, strong clumping, high absorption and thoughtful everyday cat care.",
      },
      { property: "og:title", content: "PAWSIYA — Pure Comfort. Cleaner Spaces. Happier Cats." },
      {
        property: "og:description",
        content:
          "A naturally powerful, exceptionally clean way to care. Explore PAWSIYA premium bentonite cat litter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { label: "Home", id: "home" },
  { label: "Our Story", id: "our-story" },
  { label: "Product", id: "product" },
  { label: "Benefits", id: "benefits" },
  { label: "How to Use", id: "how-to-use" },
];
const icons = {
  clump: Layers3,
  drop: Droplets,
  air: Wind,
  sparkles: Sparkles,
  leaf: Leaf,
  flower: Flower2,
};

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    nav.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <header className="site-header">
        <a href="#home" aria-label="PAWSIYA home">
          <Logo />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="brand" className="header-discover">
          <a href="#product">
            Discover PAWSIYA <ArrowRight />
          </a>
        </Button>
        <Button
          className="mobile-toggle"
          variant="ghost"
          size="icon"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <Button asChild variant="brand">
              <a href="#product" onClick={() => setMenuOpen(false)}>
                Discover PAWSIYA <ArrowRight />
              </a>
            </Button>
          </nav>
        )}
      </header>
      <main>
        <section id="home" className="hero">
          <img
            className="hero-photo"
            src={relaxedCat}
            alt="A beautiful tabby cat resting peacefully in a bright home"
            fetchPriority="high"
          />
          <Reveal className="hero-content">
            <div className="eyebrow">A little nature. A lot of love.</div>
            <h1>
              Pure comfort.
              <br />
              Cleaner spaces.
              <br />
              <em>Happier cats.</em>
            </h1>
            <p className="hero-copy">
              Discover the natural power of premium
              <br />
              bentonite cat litter. Thoughtfully made for
              <br />
              the little paws that make a home.
            </p>
            <div className="hero-actions">
              <Button asChild variant="brand">
                <a href="#product">
                  Discover PAWSIYA <ArrowRight />
                </a>
              </Button>
              <a className="hero-secondary" href="#our-story">
                Our story <ArrowRight size={14} />
              </a>
            </div>
          </Reveal>
          <div className="hero-pouch">
            <Pouch />
            <p className="hero-footnote">ILLUSTRATIVE PACKAGING MOCKUP</p>
          </div>
          <a href="#our-story" className="hero-scroll">
            <ArrowDown size={20} strokeWidth={1} />
            <span>DISCOVER PAWSIYA</span>
          </a>
          <span className="hero-number">01 — 09</span>
        </section>
        <div className="quality-strip">
          <span>
            <Leaf />
            100% NATURAL BENTONITE
          </span>
          <span>
            <Layers3 />
            STRONG CLUMPING
          </span>
          <span>
            <Feather />
            LOW DUST. PURE COMFORT.
          </span>
        </div>
        <section id="our-story" className="section story-section">
          <Reveal className="section-title">
            <div className="eyebrow">Their world. Our inspiration.</div>
            <h2>
              They deserve a world
              <br />
              that feels <em>pure.</em>
            </h2>
            <p>Every little detail matters when it comes to your cat’s comfort.</p>
          </Reveal>
          <div className="story-gallery">
            <Reveal className="story-item">
              <ParallaxImage
                src={fluffyCat}
                alt="A ginger cat rolling happily and showing its soft paws"
              />
              <div className="image-caption">
                <span>THE LITTLE MOMENTS</span>
                <span>01</span>
              </div>
            </Reveal>
            <Reveal className="story-item" delay={0.12}>
              <ParallaxImage
                src={kitten}
                alt="A playful domestic kitten reaching its paw into the air"
              />
              <div className="image-caption">
                <span>A WORLD OF WONDER</span>
                <span>02</span>
              </div>
            </Reveal>
            <Reveal className="story-item" delay={0.24}>
              <ParallaxImage
                src={heroCat}
                alt="A beautiful long-haired ginger cat exploring its surroundings"
              />
              <div className="image-caption">
                <span>COMFORT, IN EVERY CORNER</span>
                <span>03</span>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <p className="story-bottom">
              From playful kittens to gentle companions — Persian, British Shorthair, Siamese,
              Ragdoll, Maine Coon, and every little personality in between. Their comfort is at the
              heart of PAWSIYA.
            </p>
          </Reveal>
        </section>
        <section id="product" className="product-intro">
          <Reveal className="product-presentation">
            <Pouch />
            <p className="mockup-label">
              Packaging concept · Illustrative mockup
              <br />
              Final product packaging may differ.
            </p>
          </Reveal>
          <Reveal className="product-copy">
            <div className="eyebrow">Meet PAWSIYA</div>
            <h2>
              Introducing
              <br />a cleaner way
              <br />
              to <em>care.</em>
            </h2>
            <p className="lead">PAWSIYA Premium Bentonite Cat Litter.</p>
            <p className="body-copy">
              Natural at its heart. Thoughtful in every detail.
              <br />A simple everyday essential, designed around
              <br />
              your cat’s comfort and your home.
            </p>
            <Button asChild variant="editorial">
              <a href="#bentonite">
                Experience the difference <ArrowRight />
              </a>
            </Button>
            <div className="composition">
              <Leaf strokeWidth={1.3} />
              {product.composition}
            </div>
          </Reveal>
        </section>
        <section id="bentonite" className="section bentonite-section">
          <Reveal className="section-title">
            <div className="eyebrow">The power of nature</div>
            <h2>
              Naturally powerful.
              <br />
              <em>Exceptionally clean.</em>
            </h2>
            <p>Small granules. A meaningful difference in your daily routine.</p>
          </Reveal>
          <Reveal>
            <LitterDemo />
          </Reveal>
          <Reveal className="claim-row">
            <div>
              <strong>350%</strong>
              <span>HIGH ABSORPTION — UP TO {product.absorptionPercent}%</span>
            </div>
            <div>
              <strong>&lt;{product.dustPercentLimit}%</strong>
              <span>LOW DUST</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>NATURAL SODIUM BENTONITE</span>
            </div>
          </Reveal>
        </section>
        <section id="benefits" className="section benefits-section">
          <Reveal className="section-title">
            <div className="eyebrow">Thoughtfully made. Naturally better.</div>
            <h2>
              Why <em>PAWSIYA?</em>
            </h2>
            <p>Six thoughtful details. One cleaner everyday experience.</p>
          </Reveal>
          <div className="benefit-grid">
            {features.map((feature, i) => {
              const Icon = icons[feature.icon];
              return (
                <Reveal key={feature.name} delay={(i % 3) * 0.08} className="benefit-item">
                  <Icon />
                  <h3>{feature.name}</h3>
                  <p>{feature.text}</p>
                </Reveal>
              );
            })}
          </div>
        </section>
        <section id="how-to-use" className="section">
          <Reveal className="section-title">
            <div className="eyebrow">A simple ritual of care</div>
            <h2>
              A little care.
              <br />
              <em>Every day.</em>
            </h2>
            <p>Three simple steps for a cleaner litter space.</p>
          </Reveal>
          <div className="use-grid">
            {[
              {
                title: "FILL",
                description: "Pour PAWSIYA litter into a clean litter tray.",
                Icon: Layers3,
              },
              {
                title: "SCOOP",
                description: "Remove formed clumps and waste regularly.",
                Icon: Shovel,
              },
              {
                title: "REFILL",
                description: "Top up the litter to maintain the desired level.",
                Icon: Plus,
              },
            ].map((step, i) => (
              <Reveal key={step.title} className="use-item" delay={i * 0.1}>
                <div className="use-art">
                  <step.Icon />
                  <div className="litter-tray">
                    <div className="granule-surface" />
                  </div>
                  {i !== 1 && <div className="falling-granules" />}
                </div>
                <div className="use-step">
                  <span>0{i + 1}</span>
                  <h3>{step.title}</h3>
                </div>
                <p>{step.description}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="lifestyle">
          <ParallaxImage
            src={fluffyCat}
            alt="A happy ginger cat relaxing with its paws curled in a peaceful space"
          />
          <Reveal className="lifestyle-copy">
            <div className="eyebrow">A happy cat. A happier home.</div>
            <h2>
              Because the
              <br />
              little things
              <br />
              make a{" "}
              <em>
                big
                <br />
                difference.
              </em>
            </h2>
            <p>Thoughtfully designed for cleaner spaces and everyday cat care.</p>
          </Reveal>
        </section>
        <section className="final-showcase">
          <Reveal className="section-title">
            <div className="eyebrow">Pure by nature. PAWSIYA by choice.</div>
            <h2>
              Premium care.
              <br />
              <em>In every granule.</em>
            </h2>
          </Reveal>
          <div className="showcase-layout">
            <Reveal className="showcase-facts">
              <div>
                <Leaf />
                <span>100% natural sodium bentonite</span>
              </div>
              <div>
                <Layers3 />
                <span>Strong clumping</span>
              </div>
              <div>
                <Wind />
                <span>Effective odour control</span>
              </div>
            </Reveal>
            <Pouch />
            <Reveal className="showcase-facts">
              <div>
                <Droplets />
                <span>High absorption · up to 350%</span>
              </div>
              <div>
                <Feather />
                <span>Low dust · less than 1%</span>
              </div>
              <div>
                <Flower2 />
                <span>{product.fragrance}</span>
              </div>
            </Reveal>
          </div>
          <p className="mockup-label">
            PAWSIYA · PREMIUM BENTONITE CAT LITTER · 10 KG
            <br />
            Illustrative packaging mockup. Not confirmed final packaging.
          </p>
        </section>
        <section className="brand-finale">
          <Reveal className="finale-copy">
            <Logo />
            <h2>
              Because your cat
              <br />
              deserves <em>better.</em>
            </h2>
            <p>
              Premium Bentonite Cat Litter.
              <br />
              Naturally Powerful. Exceptionally Clean.
            </p>
          </Reveal>
          <ParallaxImage
            className="finale-image"
            src={homeCat}
            alt="A cheerful cat looking up in a clean, bright home"
          />
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-brand">
          <Logo />
          <span>
            Premium Bentonite Cat Litter.
            <br />
            Natural comfort. Thoughtful care.
          </span>
        </div>
        <p>© 2026 PAWSIYA. All rights reserved.</p>
        <a className="footer-top" href="#home">
          Back to the beginning <ArrowUp size={13} />
        </a>
      </footer>
    </>
  );
}
