// =====================================================
// PRODUCT DETAIL PAGE
// =====================================================
function ProductPage() {
  const { page, navigate, addToCart, state, toggleWishlist } = useStore();
  const product = productById(page.data?.id) || window.ANIMIKA_DATA.PRODUCTS[0];
  const { PRODUCTS, REVIEW_SAMPLES } = window.ANIMIKA_DATA;

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(product.sizes?.[1] || product.sizes?.[0] || null);
  const [color, setColor] = useState(product.colors?.[0] || null);
  const [printSize, setPrintSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");

  useEffect(() => {
    setImgIdx(0); setQty(1);
    setSize(product.sizes?.[1] || product.sizes?.[0] || null);
    setColor(product.colors?.[0] || null);
    setPrintSize(null);
  }, [product.id]);

  const fav = state.wishlist.includes(product.id);
  const gallery = product.gallery || [product.img];
  const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.series === product.series)).slice(0, 4);

  const handleAdd = () => {
    const variant = {};
    if (size) variant.size = size;
    if (color) variant.color = color;
    if (printSize) variant.print = printSize;
    addToCart(product, qty, Object.keys(variant).length ? variant : null);
  };

  const save = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div className="pdp">
      <div className="breadcrumb">
        <a onClick={() => navigate("home")}>Home</a>
        <span className="sep">/</span>
        <a onClick={() => navigate("shop")}>Shop</a>
        <span className="sep">/</span>
        <a onClick={() => navigate("shop", { category: product.category })}>{product.category}</a>
        <span className="sep">/</span>
        <span>{product.name}</span>
      </div>

      <div className="pdp-grid">
        <div className="pdp-gallery">
          <div className="pdp-thumbs">
            {gallery.map((g, i) => (
              <div key={i} className={"pdp-thumb" + (i === imgIdx ? " active" : "")} onClick={() => setImgIdx(i)}>
                <img src={g} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
          <div className="pdp-main-img">
            {product.tag && <span className="img-tag">{product.tag}</span>}
            <img src={gallery[imgIdx]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>

        <div className="pdp-info">
          <span className="pdp-series">{product.series} · {product.type}</span>
          <h1 className="pdp-name">{product.name}</h1>
          <div className="pdp-rating">
            <span className="stars">★★★★★</span>
            <span>{product.rating} · {product.reviews || 0} reviews</span>
            <span style={{ color: "var(--muted)" }}>· {product.inStock ? "In stock" : "Sold out"}</span>
          </div>

          <div className="pdp-price-row">
            <span className="pdp-price">{fmt(product.price)}</span>
            {product.originalPrice && <>
              <span className="pdp-strike">{fmt(product.originalPrice)}</span>
              <span className="pdp-save">SAVE {save}%</span>
            </>}
          </div>

          <p style={{ lineHeight: 1.6 }}>{product.blurb}</p>

          {product.sizes && (
            <div className="pdp-section">
              <h6>Size · <span style={{ color: "var(--accent)" }}>{size}</span></h6>
              <div className="swatches">
                {product.sizes.map((s) => (
                  <button key={s} className={"swatch" + (s === size ? " active" : "")} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {product.colors && (
            <div className="pdp-section">
              <h6>Color · <span style={{ color: "var(--accent)" }}>{color}</span></h6>
              <div className="swatches">
                {product.colors.map((c) => (
                  <button key={c} className={"swatch" + (c === color ? " active" : "")} onClick={() => setColor(c)}>{c}</button>
                ))}
              </div>
            </div>
          )}

          {product.category === "posters" && (
            <div className="pdp-section">
              <h6>Print Size · <span style={{ color: "var(--accent)" }}>{printSize || "—"}</span></h6>
              <div className="swatches">
                {(product.sizes || ["A3", "A2", "A1"]).map((s) => (
                  <button key={s} className={"swatch" + (s === printSize ? " active" : "")} onClick={() => setPrintSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="pdp-section">
            <h6>Quantity</h6>
            <div className="qty-row">
              <div className="qty-stepper">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <input value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} />
                <button onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <button className="btn primary lg" style={{ flex: 1 }} onClick={handleAdd}>
                Add to cart · {fmt(product.price * qty)}
              </button>
              <button className={"btn"} onClick={() => toggleWishlist(product.id)} title="Wishlist">
                <Icon name="heart" /> {fav ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          <div className="pdp-meta">
            <div className="meta-item"><Icon name="truck" /><div><strong>Free shipping</strong>over $99</div></div>
            <div className="meta-item"><Icon name="shield" /><div><strong>Authenticated</strong>verified original</div></div>
            <div className="meta-item"><Icon name="package" /><div><strong>Ships in</strong>1–2 business days</div></div>
            <div className="meta-item"><Icon name="check" /><div><strong>30-day</strong>easy returns</div></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="pdp-tabs">
        <div className="pdp-tab-headers">
          {["description", "specs", "reviews", "shipping"].map((t) => (
            <button key={t} className={"pdp-tab-header" + (t === tab ? " active" : "")} onClick={() => setTab(t)}>
              {t === "specs" ? "Specifications" : t === "reviews" ? `Reviews (${product.reviews || 0})` : t}
            </button>
          ))}
        </div>
        <div className="pdp-tab-content">
          {tab === "description" && (
            <div>
              <p>{product.blurb}</p>
              <p>Each piece is sourced directly from the manufacturer and verified by our QC team in Tokyo before shipping. Packaging is collector-grade — your figure arrives in pristine condition or we make it right.</p>
              <p>Care: Display away from direct sunlight to preserve paint. Wipe gently with a microfiber cloth. Avoid solvents.</p>
            </div>
          )}
          {tab === "specs" && (
            <table className="specs-table">
              <tbody>
                {Object.entries(product.specs || {}).map(([k, v]) => (
                  <tr key={k}><td>{k}</td><td>{v}</td></tr>
                ))}
                <tr><td>SKU</td><td>{product.id.toUpperCase()}-{product.series.replace(/\s/g, "").slice(0, 4).toUpperCase()}</td></tr>
                <tr><td>Origin</td><td>Japan</td></tr>
              </tbody>
            </table>
          )}
          {tab === "reviews" && (
            <div className="review-list">
              {REVIEW_SAMPLES.map((r, i) => (
                <div key={i} className="review-item">
                  <div className="review-head">
                    <div>
                      <div className="review-author">{r.author}</div>
                      <span className="stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                    </div>
                    <span className="review-date">{r.date}</span>
                  </div>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          )}
          {tab === "shipping" && (
            <div>
              <p><strong>Standard Shipping</strong> — Free over $99, otherwise $9.99. Delivered in 5–7 business days.</p>
              <p><strong>Express Shipping</strong> — $19.99. Delivered in 2–3 business days via DHL Express.</p>
              <p><strong>International</strong> — Calculated at checkout. Tracking and insurance always included.</p>
              <p><strong>Returns</strong> — 30-day window for unopened items. Buyer pays return shipping unless the item arrived damaged.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      <div style={{ marginTop: 80 }}>
        <div className="section-header">
          <div>
            <span className="section-eyebrow">You might also like</span>
            <h2 className="section-title">RELATED <span className="accent">DROPS</span></h2>
          </div>
        </div>
        <div className="product-grid">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} onClick={(prod) => navigate("product", { id: prod.id })} />
          ))}
        </div>
      </div>
    </div>
  );
}

window.ProductPage = ProductPage;
