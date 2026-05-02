// =====================================================
// SHOP PAGE
// =====================================================
function ShopPage() {
  const { navigate, page } = useStore();
  const { PRODUCTS, SERIES, CATEGORIES } = window.ANIMIKA_DATA;
  const initial = page.data || {};

  const [selectedCats, setSelectedCats] = useState(initial.category ? [initial.category] : []);
  const [selectedSeries, setSelectedSeries] = useState([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    if (initial.category && !selectedCats.includes(initial.category)) {
      setSelectedCats([initial.category]);
    }
  }, [page.data]);

  const toggle = (arr, setArr, v) => {
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (selectedCats.length && !selectedCats.includes(p.category)) return false;
      if (selectedSeries.length && !selectedSeries.includes(p.series)) return false;
      if (p.price < priceMin || p.price > priceMax) return false;
      if (inStockOnly && !p.inStock) return false;
      if (onSaleOnly && !p.originalPrice) return false;
      return true;
    });
    if (sort === "price-low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "newest") list = [...list].sort((a, b) => (b.tag === "NEW" ? 1 : 0) - (a.tag === "NEW" ? 1 : 0));
    return list;
  }, [selectedCats, selectedSeries, priceMin, priceMax, inStockOnly, onSaleOnly, sort]);

  const catCounts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c.id, PRODUCTS.filter((p) => p.category === c.id).length])), []);
  const seriesCounts = useMemo(() => Object.fromEntries(SERIES.map((s) => [s, PRODUCTS.filter((p) => p.series === s).length])), []);

  const activeChips = [
    ...selectedCats.map((c) => ({ label: CATEGORIES.find((x) => x.id === c)?.name || c, clear: () => setSelectedCats(selectedCats.filter((x) => x !== c)) })),
    ...selectedSeries.map((s) => ({ label: s, clear: () => setSelectedSeries(selectedSeries.filter((x) => x !== s)) })),
    ...(onSaleOnly ? [{ label: "On Sale", clear: () => setOnSaleOnly(false) }] : []),
    ...(inStockOnly ? [{ label: "In Stock", clear: () => setInStockOnly(false) }] : []),
  ];

  const titleCat = selectedCats.length === 1 ? CATEGORIES.find((c) => c.id === selectedCats[0])?.name : null;

  return (
    <div className="shop-layout">
      <aside className="filters">
        <div className="filter-group">
          <h5>Category</h5>
          <div className="filter-list">
            {CATEGORIES.map((c) => (
              <label key={c.id} className="filter-row" onClick={(e) => e.preventDefault()}>
                <span className={"checkbox" + (selectedCats.includes(c.id) ? " checked" : "")} onClick={() => toggle(selectedCats, setSelectedCats, c.id)}></span>
                <span onClick={() => toggle(selectedCats, setSelectedCats, c.id)}>{c.name}</span>
                <span className="count">{catCounts[c.id]}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h5>Series</h5>
          <div className="filter-list">
            {SERIES.map((s) => seriesCounts[s] > 0 && (
              <label key={s} className="filter-row">
                <span className={"checkbox" + (selectedSeries.includes(s) ? " checked" : "")} onClick={() => toggle(selectedSeries, setSelectedSeries, s)}></span>
                <span onClick={() => toggle(selectedSeries, setSelectedSeries, s)}>{s}</span>
                <span className="count">{seriesCounts[s]}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h5>Price</h5>
          <div className="range-inputs">
            <input type="number" value={priceMin} onChange={(e) => setPriceMin(+e.target.value || 0)} />
            <span>—</span>
            <input type="number" value={priceMax} onChange={(e) => setPriceMax(+e.target.value || 0)} />
          </div>
        </div>
        <div className="filter-group">
          <h5>Availability</h5>
          <div className="filter-list">
            <label className="filter-row">
              <span className={"checkbox" + (inStockOnly ? " checked" : "")} onClick={() => setInStockOnly(!inStockOnly)}></span>
              <span onClick={() => setInStockOnly(!inStockOnly)}>In stock only</span>
            </label>
            <label className="filter-row">
              <span className={"checkbox" + (onSaleOnly ? " checked" : "")} onClick={() => setOnSaleOnly(!onSaleOnly)}></span>
              <span onClick={() => setOnSaleOnly(!onSaleOnly)}>On sale</span>
            </label>
          </div>
        </div>
      </aside>

      <main className="shop-main">
        <div className="shop-banner">
          <h2>{titleCat ? titleCat.toUpperCase() : "ALL"} <span className="accent">/ COLLECTION</span></h2>
          <p>Authenticated, hand-picked, and shipped with the kind of care your shelf deserves.</p>
        </div>

        <div className="shop-toolbar">
          <span className="shop-count"><strong>{filtered.length}</strong> products</span>
          <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-low">Sort: Price · Low to High</option>
            <option value="price-high">Sort: Price · High to Low</option>
            <option value="rating">Sort: Top Rated</option>
          </select>
        </div>

        {activeChips.length > 0 && (
          <div className="active-chips">
            {activeChips.map((c, i) => (
              <span key={i} className="chip" onClick={c.clear}>{c.label} ×</span>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div style={{ padding: 80, textAlign: "center", border: "2px solid var(--ink)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, textTransform: "uppercase" }}>No matches</h3>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>Try loosening your filters.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onClick={(prod) => navigate("product", { id: prod.id })} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

window.ShopPage = ShopPage;
