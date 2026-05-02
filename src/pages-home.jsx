// =====================================================
// HOME PAGE
// =====================================================
function HomePage() {
  const { navigate } = useStore();
  const { PRODUCTS, CATEGORIES, IMG } = window.ANIMIKA_DATA;
  const featured = PRODUCTS.filter((p) => p.featured);
  const trending = PRODUCTS.filter((p) => p.tag === "BESTSELLER" || p.tag === "NEW").slice(0, 8);

  return (
    <>
      {/* Hero - manga panels */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-grid">
            <div className="panel panel-main">
              <div>
                <span className="panel-tag">Vol. 04 · Spring 2026 Drop</span>
                <h1 className="hero-title">
                  COLLECT<br/>
                  THE <span className="accent">CHAOS.</span><br/>
                  <span className="stroke">WEAR THE</span><br/>
                  LEGEND.
                </h1>
              </div>
              <div>
                <p className="hero-sub">
                  Limited-edition figures, premium apparel, and signed prints from the artists shaping anime culture today. Shipped from Tokyo. Built to outlive the hype.
                </p>
                <div className="hero-cta-row">
                  <button className="btn primary lg" onClick={() => navigate("shop")}>
                    Shop the drop <Icon name="arrow" />
                  </button>
                  <button className="btn ghost lg" onClick={() => navigate("shop", { category: "figures" })}>
                    All figures
                  </button>
                </div>
              </div>
            </div>

            <div className="panel panel-img" style={{ backgroundImage: `url(${IMG.fig3})` }}>
              <span className="panel-num">01</span>
              <span className="panel-label">Gojo · 1/6 Scale</span>
            </div>

            <div className="panel panel-stat">
              <span className="num">5,000</span>
              <span className="label">Limited pieces shipped this month</span>
            </div>

            <div className="panel panel-img" style={{ backgroundImage: `url(${IMG.shibuya})` }}>
              <span className="panel-num">02</span>
              <span className="panel-label">Shibuya HQ</span>
            </div>

            <div className="panel panel-img" style={{ backgroundImage: `url(${IMG.fig1})` }}>
              <span className="panel-num">03</span>
              <span className="panel-label">Zoro · Bestseller</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Chapter 01 / Categories</span>
            <h2 className="section-title">SHOP BY <span className="accent">CATEGORY</span></h2>
          </div>
          <button className="btn ghost" onClick={() => navigate("shop")}>View everything <Icon name="arrow" /></button>
        </div>
        <div className="cats">
          {CATEGORIES.map((c, i) => (
            <div key={c.id} className="cat-card" onClick={() => navigate("shop", { category: c.id })}>
              <div className="cat-bg" style={{ backgroundImage: `url(${c.img})` }}></div>
              <div className="cat-overlay"></div>
              <span className="cat-num">0{i + 1}</span>
              <span className="cat-name">{c.name}</span>
              <span className="cat-count">{c.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <React.Fragment key={i}>
              <span>NEW DROP</span><span className="dot">●</span>
              <span>WANO COLLECTION</span><span className="dot">●</span>
              <span>SHIPS WORLDWIDE</span><span className="dot">●</span>
              <span>FREE OVER $99</span><span className="dot">●</span>
              <span>LIMITED EDITION</span><span className="dot">●</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Chapter 02 / Featured</span>
            <h2 className="section-title">HEADLINE <span className="accent">DROPS</span></h2>
          </div>
          <button className="btn ghost" onClick={() => navigate("shop")}>See all <Icon name="arrow" /></button>
        </div>
        <div className="product-grid cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onClick={(prod) => navigate("product", { id: prod.id })} />
          ))}
        </div>
      </section>

      {/* Feature band */}
      <section className="feat-band">
        <div className="inner">
          <h2 className="ttl">
            BUILT FOR <span className="accent">COLLECTORS</span>,<br/>
            <span className="stroke">PRICED FOR</span> EVERYONE.
          </h2>
          <div className="feat-grid">
            <div className="feat-cell">
              <span className="icon-num">01</span>
              <h5>Authenticity guaranteed</h5>
              <p>Every figure verified by manufacturer code. Counterfeits never enter our warehouse.</p>
            </div>
            <div className="feat-cell">
              <span className="icon-num">02</span>
              <h5>Tokyo to your door</h5>
              <p>DHL Express ships in 48 hours. Tracked, insured, and packed by people who care.</p>
            </div>
            <div className="feat-cell">
              <span className="icon-num">03</span>
              <h5>Pre-order, your way</h5>
              <p>Reserve with 20% deposit. Cancel anytime before the manufacturer locks production.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Chapter 03 / Trending</span>
            <h2 className="section-title">FAN <span className="accent">FAVORITES</span></h2>
          </div>
        </div>
        <div className="product-grid">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} onClick={(prod) => navigate("product", { id: prod.id })} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="newsletter-inner">
          <div>
            <h3>JOIN THE <span className="accent">DOJO.</span><br/>FIRST DIBS ON DROPS.</h3>
            <p style={{ marginTop: 14, color: "var(--muted)", maxWidth: 460 }}>
              Subscribers get 24-hour early access to limited editions and a 10% welcome code.
            </p>
          </div>
          <form className="form-row" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="your@email.com" />
            <button>Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}

window.HomePage = HomePage;
