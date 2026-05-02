// =====================================================
// SHARED COMPONENTS
// =====================================================
const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;

// ---------- Icons ----------
const Icon = ({ name, size = "" }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></>,
    cart: <><path d="M3 4h2l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></>,
    heart: <path d="M12 21s-7-5-9-10c-1-3 1-6 4-6 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 3 4 6-2 5-9 10-9 10z"/>,
    close: <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>,
    chevron: <path d="M9 6l6 6-6 6"/>,
    chevronDown: <path d="M6 9l6 6 6-6"/>,
    arrow: <><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></>,
    arrowLeft: <><path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/></>,
    check: <path d="M5 12l5 5L20 7"/>,
    truck: <><path d="M1 8h13v9H1z"/><path d="M14 11h5l3 3v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    shield: <path d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6z"/>,
    package: <><path d="M21 8l-9 4-9-4 9-4z"/><path d="M3 8v9l9 4 9-4V8"/><path d="M12 12v9"/></>,
    star: <path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4-6.5 4 2-7L2 9h7z" fill="currentColor"/>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    filter: <><path d="M3 6h18"/><path d="M6 12h12"/><path d="M10 18h4"/></>,
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
    google: <><path d="M21 12c0 5-4 9-9 9s-9-4-9-9 4-9 9-9c2.4 0 4.6.9 6.2 2.4" fill="none"/><path d="M21 12h-9v3h5.5c-.5 2-2.5 3.5-5.5 3.5" fill="none"/></>,
    apple: <path d="M16 8c-1 0-2 1-3 1s-2-1-3-1c-2 0-4 2-4 5 0 4 3 7 4 7 1 0 2-1 3-1s2 1 3 1c1 0 4-3 4-7 0-3-2-5-4-5z" fill="currentColor"/>,
  };
  const cls = `icon ${size}`;
  return <svg viewBox="0 0 24 24" className={cls}>{paths[name]}</svg>;
};

// ---------- Store / Context ----------
const StoreContext = createContext(null);
const useStore = () => useContext(StoreContext);

const STORAGE_KEY = "animika_state_v1";

const initialState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    cart: [],
    wishlist: [],
    user: null,
    orders: [
      {
        id: "AMK-2026-0413",
        date: "Apr 13, 2026",
        status: "delivered",
        total: 217.00,
        items: [
          { productId: "p02", qty: 1, variant: null },
          { productId: "p10", qty: 2, variant: { size: "L", color: "Black" } },
        ],
      },
      {
        id: "AMK-2026-0421",
        date: "Apr 21, 2026",
        status: "shipped",
        total: 289.00,
        items: [
          { productId: "p03", qty: 1, variant: null },
        ],
      },
    ],
  };
};

function StoreProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [page, setPage] = useState({ name: "home", data: null });
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const navigate = useCallback((name, data = null) => {
    setPage({ name, data });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const addToCart = useCallback((product, qty = 1, variant = null) => {
    setState((s) => {
      const key = product.id + JSON.stringify(variant || {});
      const existing = s.cart.find((it) => it.key === key);
      let cart;
      if (existing) {
        cart = s.cart.map((it) => it.key === key ? { ...it, qty: it.qty + qty } : it);
      } else {
        cart = [...s.cart, { key, productId: product.id, qty, variant }];
      }
      return { ...s, cart };
    });
    showToast(`Added · ${product.name}`);
    setCartOpen(true);
  }, [showToast]);

  const updateCartQty = useCallback((key, qty) => {
    setState((s) => ({
      ...s,
      cart: qty <= 0
        ? s.cart.filter((it) => it.key !== key)
        : s.cart.map((it) => it.key === key ? { ...it, qty } : it),
    }));
  }, []);

  const removeFromCart = useCallback((key) => {
    setState((s) => ({ ...s, cart: s.cart.filter((it) => it.key !== key) }));
  }, []);

  const clearCart = useCallback(() => {
    setState((s) => ({ ...s, cart: [] }));
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setState((s) => {
      const has = s.wishlist.includes(productId);
      return { ...s, wishlist: has ? s.wishlist.filter((id) => id !== productId) : [...s.wishlist, productId] };
    });
  }, []);

  const login = useCallback((user) => {
    setState((s) => ({ ...s, user }));
    showToast(`Welcome, ${user.name}`);
  }, [showToast]);

  const logout = useCallback(() => {
    setState((s) => ({ ...s, user: null }));
    showToast("Signed out");
  }, [showToast]);

  const placeOrder = useCallback((order) => {
    const id = "AMK-2026-" + String(Math.floor(Math.random() * 9000) + 1000);
    const newOrder = { ...order, id, date: "Apr 30, 2026", status: "processing" };
    setState((s) => ({ ...s, orders: [newOrder, ...s.orders], cart: [] }));
    return newOrder;
  }, []);

  const value = {
    state, page, navigate,
    cartOpen, setCartOpen,
    addToCart, updateCartQty, removeFromCart, clearCart,
    toggleWishlist,
    login, logout, placeOrder,
    toast, showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

// ---------- Helpers ----------
const productById = (id) => window.ANIMIKA_DATA.PRODUCTS.find((p) => p.id === id);
const fmt = (n) => "$" + n.toFixed(2);

// ---------- Header / Footer ----------
function Header() {
  const { state, page, navigate, setCartOpen } = useStore();
  const cartCount = state.cart.reduce((a, b) => a + b.qty, 0);
  const links = [
    { name: "Home", id: "home" },
    { name: "Shop", id: "shop" },
    { name: "Figures", id: "shop", data: { category: "figures" } },
    { name: "Apparel", id: "shop", data: { category: "apparel" } },
    { name: "Manga", id: "shop", data: { category: "manga" } },
  ];
  return (
    <>
      <div className="announcement">
        <div className="announcement-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <React.Fragment key={i}>
              <span><span className="star">★</span> Free shipping over $99</span>
              <span><span className="star">★</span> New drop · Wano Collection live now</span>
              <span><span className="star">★</span> Pre-orders · Summer 2026 figures</span>
              <span><span className="star">★</span> Members get 10% off · Sign in</span>
              <span><span className="star">★</span> Limited editions ship from Tokyo</span>
            </React.Fragment>
          ))}
        </div>
      </div>
      <header className="header">
        <div className="header-inner">
          <nav className="nav">
            {links.map((l, i) => (
              <button
                key={i}
                className={page.name === l.id && !l.data ? "active" : ""}
                onClick={() => navigate(l.id, l.data)}
              >{l.name}</button>
            ))}
          </nav>
          <div className="logo" onClick={() => navigate("home")}>
            ANIMIKA <span className="jp">アニミカ</span>
          </div>
          <div className="header-right">
            <button className="icon-btn" title="Search"><Icon name="search" /></button>
            <button className="icon-btn" title="Account" onClick={() => navigate(state.user ? "account" : "auth")}>
              <Icon name="user" />
            </button>
            <button className="icon-btn" title="Cart" onClick={() => setCartOpen(true)}>
              <Icon name="cart" />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function Footer() {
  const { navigate } = useStore();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">ANIMIKA <span className="jp">アニミカ</span></div>
            <p>Premium anime figures, apparel, and ephemera. Curated drops from Tokyo, Osaka, and beyond. Shipping worldwide since 2019.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a onClick={() => navigate("shop", { category: "figures" })}>Figures</a></li>
              <li><a onClick={() => navigate("shop", { category: "apparel" })}>Apparel</a></li>
              <li><a onClick={() => navigate("shop", { category: "posters" })}>Art Prints</a></li>
              <li><a onClick={() => navigate("shop", { category: "manga" })}>Manga</a></li>
              <li><a onClick={() => navigate("shop", { category: "accessories" })}>Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><a>Shipping</a></li>
              <li><a>Returns</a></li>
              <li><a>Pre-orders</a></li>
              <li><a>FAQ</a></li>
              <li><a>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Account</h4>
            <ul>
              <li><a onClick={() => navigate("auth")}>Sign in</a></li>
              <li><a onClick={() => navigate("account")}>Orders</a></li>
              <li><a onClick={() => navigate("account")}>Wishlist</a></li>
              <li><a>Loyalty</a></li>
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul>
              <li><a>Instagram</a></li>
              <li><a>TikTok</a></li>
              <li><a>YouTube</a></li>
              <li><a>Discord</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Animika · Tokyo / Berlin</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}

// ---------- Product Card ----------
function ProductCard({ product, onClick }) {
  const { state, toggleWishlist, addToCart } = useStore();
  const fav = state.wishlist.includes(product.id);
  const onCard = () => onClick ? onClick(product) : null;
  const onFav = (e) => { e.stopPropagation(); toggleWishlist(product.id); };
  const onQuick = (e) => {
    e.stopPropagation();
    const variant = product.sizes ? { size: product.sizes[0], color: product.colors?.[0] } : null;
    addToCart(product, 1, variant);
  };
  return (
    <div className="card" onClick={onCard}>
      <div className="card-img-wrap">
        {product.tag && <span className={"card-tag" + (product.tag === "EXCLUSIVE" || product.tag === "BESTSELLER" ? " dark" : "")}>{product.tag}</span>}
        <button className={"card-fav" + (fav ? " active" : "")} onClick={onFav}>
          <Icon name="heart" size="sm" />
        </button>
        <div className="card-img">
          <img src={product.img} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <button className="card-quick" onClick={onQuick}>Quick add · {fmt(product.price)}</button>
      </div>
      <div className="card-body">
        <span className="card-series">{product.series} · {product.type}</span>
        <h3 className="card-name">{product.name}</h3>
        <div className="card-foot">
          <span className="card-price">
            {product.originalPrice && <span className="strike">{fmt(product.originalPrice)}</span>}
            {fmt(product.price)}
          </span>
          <span className="card-rating"><Icon name="star" size="sm" /> {product.rating}</span>
        </div>
      </div>
    </div>
  );
}

// ---------- Toast ----------
function Toast() {
  const { toast } = useStore();
  return <div className={"toast" + (toast ? " show" : "")}><span className="dot"></span>{toast}</div>;
}

// Export to window
Object.assign(window, { Icon, StoreContext, useStore, StoreProvider, productById, fmt, Header, Footer, ProductCard, Toast });
