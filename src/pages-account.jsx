// =====================================================
// ACCOUNT PAGE — Orders, Wishlist, Profile
// =====================================================
function AccountPage() {
  const { state, navigate, logout, toggleWishlist } = useStore();
  const [tab, setTab] = useState("orders");

  if (!state.user) {
    return (
      <div className="account-grid">
        <div></div>
        <div style={{ padding: 80, border: "2px solid var(--ink)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 48, textTransform: "uppercase" }}>SIGN IN REQUIRED</h2>
          <p style={{ color: "var(--muted)", marginTop: 8, marginBottom: 24 }}>Sign in to view orders and account details.</p>
          <button className="btn primary" onClick={() => navigate("auth")}>Sign in</button>
        </div>
      </div>
    );
  }

  const wishlistProducts = state.wishlist.map(productById).filter(Boolean);

  return (
    <div className="account-grid">
      <aside className="account-side">
        <div className="account-user">
          <div className="avatar">{state.user.name[0]?.toUpperCase()}</div>
          <div>
            <div className="name">{state.user.name}</div>
            <div className="email">{state.user.email}</div>
          </div>
        </div>
        <nav className="account-nav">
          {[
            { id: "orders", label: "Orders" },
            { id: "wishlist", label: `Wishlist (${state.wishlist.length})` },
            { id: "addresses", label: "Addresses" },
            { id: "profile", label: "Profile" },
            { id: "logout", label: "Sign out" },
          ].map((t) => (
            <button key={t.id} className={tab === t.id ? "active" : ""} onClick={() => {
              if (t.id === "logout") { logout(); navigate("home"); }
              else setTab(t.id);
            }}>{t.label}</button>
          ))}
        </nav>
      </aside>

      <main className="account-main">
        {tab === "orders" && (
          <>
            <h2>ORDER <span style={{ color: "var(--accent)" }}>HISTORY</span></h2>
            <p className="sub">{state.orders.length} order{state.orders.length === 1 ? "" : "s"}</p>
            {state.orders.length === 0 ? (
              <div style={{ padding: 60, border: "2px solid var(--ink)", textAlign: "center" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, textTransform: "uppercase" }}>NO ORDERS YET</h3>
                <button className="btn primary" style={{ marginTop: 20 }} onClick={() => navigate("shop")}>Start shopping</button>
              </div>
            ) : state.orders.map((o) => (
              <div key={o.id} className="order-card">
                <div className="order-head">
                  <div className="order-cell"><div className="lbl">Order</div><div className="val">{o.id}</div></div>
                  <div className="order-cell"><div className="lbl">Date</div><div className="val">{o.date}</div></div>
                  <div className="order-cell"><div className="lbl">Total</div><div className="val">{fmt(o.total)}</div></div>
                  <div className="order-cell"><div className="lbl">Items</div><div className="val">{o.items.reduce((a, b) => a + b.qty, 0)}</div></div>
                  <span className={"status-pill " + o.status}>{o.status}</span>
                </div>
                <div className="order-items">
                  {o.items.map((it, i) => {
                    const p = productById(it.productId);
                    if (!p) return null;
                    return (
                      <div key={i} className="order-line">
                        <div className="img"><img src={p.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" /></div>
                        <div className="info">
                          <div className="nm">{p.name}</div>
                          <div className="qt">{p.series} · Qty {it.qty}{it.variant ? " · " + Object.values(it.variant).join(", ") : ""}</div>
                        </div>
                        <div className="pr">{fmt(p.price * it.qty)}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="order-foot">
                  <button className="btn sm">Track package</button>
                  <button className="btn sm">Reorder</button>
                  <button className="btn sm">Invoice</button>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "wishlist" && (
          <>
            <h2>WISH<span style={{ color: "var(--accent)" }}>LIST</span></h2>
            <p className="sub">{state.wishlist.length} saved item{state.wishlist.length === 1 ? "" : "s"}</p>
            {wishlistProducts.length === 0 ? (
              <div style={{ padding: 60, border: "2px solid var(--ink)", textAlign: "center" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, textTransform: "uppercase" }}>NOTHING SAVED YET</h3>
                <p style={{ color: "var(--muted)", margin: "8px 0 20px" }}>Tap the heart on any product to save it here.</p>
                <button className="btn primary" onClick={() => navigate("shop")}>Browse the shop</button>
              </div>
            ) : (
              <div className="product-grid cols-3">
                {wishlistProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onClick={(prod) => navigate("product", { id: prod.id })} />
                ))}
              </div>
            )}
          </>
        )}

        {tab === "addresses" && (
          <>
            <h2>ADDRESS <span style={{ color: "var(--accent)" }}>BOOK</span></h2>
            <p className="sub">Saved shipping addresses</p>
            <div className="order-card">
              <div className="order-head" style={{ gridTemplateColumns: "1fr auto" }}>
                <div>
                  <div className="lbl" style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)" }}>Default</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 22, textTransform: "uppercase" }}>{state.user.name}</div>
                </div>
                <span className="status-pill delivered">Default</span>
              </div>
              <div style={{ padding: 20, fontFamily: "var(--font-mono)", fontSize: 13, lineHeight: 1.7 }}>
                3-12 Akasaka, Minato-ku<br/>
                Tokyo 107-0052<br/>
                Japan<br/>
                +81 3-5555-1234
              </div>
              <div className="order-foot">
                <button className="btn sm">Edit</button>
                <button className="btn sm">Delete</button>
              </div>
            </div>
            <button className="btn ghost" style={{ marginTop: 16 }}>+ Add new address</button>
          </>
        )}

        {tab === "profile" && (
          <>
            <h2>PROFILE <span style={{ color: "var(--accent)" }}>DETAILS</span></h2>
            <p className="sub">Account information</p>
            <div style={{ border: "2px solid var(--ink)", padding: 24, background: "var(--paper)" }}>
              <div className="field-group">
                <div className="field-row">
                  <div className="field"><label>Name</label><input defaultValue={state.user.name} /></div>
                  <div className="field"><label>Email</label><input defaultValue={state.user.email} /></div>
                </div>
                <div className="field-row">
                  <div className="field"><label>Phone</label><input placeholder="+81 ..." /></div>
                  <div className="field"><label>Birthday</label><input placeholder="MM/DD" /></div>
                </div>
                <div className="field">
                  <label>Favorite series</label>
                  <input placeholder="One Piece, Jujutsu Kaisen..." />
                </div>
                <button className="btn primary" style={{ alignSelf: "start" }}>Save changes</button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

window.AccountPage = AccountPage;
