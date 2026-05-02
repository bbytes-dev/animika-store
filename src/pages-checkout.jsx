// =====================================================
// CHECKOUT FLOW
// =====================================================
function CheckoutPage() {
  const { state, navigate, placeOrder } = useStore();
  const items = state.cart.map((it) => ({ ...it, product: productById(it.productId) })).filter((it) => it.product);

  const [step, setStep] = useState(1);
  const [done, setDone] = useState({});
  const [contact, setContact] = useState({ email: state.user?.email || "", phone: "" });
  const [ship, setShip] = useState({ firstName: "", lastName: "", address: "", city: "", postal: "", country: "Japan" });
  const [shipMethod, setShipMethod] = useState("standard");
  const [payMethod, setPayMethod] = useState("card");
  const [card, setCard] = useState({ num: "", name: "", exp: "", cvc: "" });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0);
  const shipPrice = shipMethod === "express" ? 19.99 : shipMethod === "overnight" ? 39.99 : (subtotal > 99 ? 0 : 9.99);
  const tax = subtotal * 0.08;
  const total = subtotal + shipPrice + tax;

  if (items.length === 0 && !order) {
    return (
      <div className="checkout">
        <div style={{ textAlign: "center", padding: 80, border: "2px solid var(--ink)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 48, textTransform: "uppercase" }}>NOTHING TO CHECKOUT</h2>
          <p style={{ color: "var(--muted)", marginTop: 8, marginBottom: 24 }}>Your cart is empty.</p>
          <button className="btn primary" onClick={() => navigate("shop")}>Browse the shop</button>
        </div>
      </div>
    );
  }

  if (order) {
    return (
      <div className="checkout">
        <div className="success-card">
          <div className="success-banner">
            <div className="check"><Icon name="check" size="lg" /></div>
            <h2>ORDER PLACED</h2>
            <div className="order-id">{order.id}</div>
          </div>
          <div className="success-body">
            <p>Thanks for your order, <strong>{ship.firstName || "collector"}</strong>. We've sent a confirmation to <strong>{contact.email || "your inbox"}</strong>. Tracking goes out as soon as it ships from Tokyo.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "16px 0" }}>
              <div className="meta-item"><Icon name="package" /><div><strong>Items</strong>{order.items.reduce((a, b) => a + b.qty, 0)} unit{order.items.length > 1 ? "s" : ""}</div></div>
              <div className="meta-item"><Icon name="truck" /><div><strong>Delivery</strong>{shipMethod === "overnight" ? "1 day" : shipMethod === "express" ? "2-3 days" : "5-7 days"}</div></div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
              <button className="btn primary" onClick={() => navigate("account")}>View order <Icon name="arrow" /></button>
              <button className="btn ghost" onClick={() => navigate("home")}>Back to home</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const validateContact = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(contact.email)) e.email = "Enter a valid email";
    if (contact.phone.length < 6) e.phone = "Enter a valid phone";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const validateShip = () => {
    const e = {};
    if (!ship.firstName) e.firstName = "Required";
    if (!ship.lastName) e.lastName = "Required";
    if (!ship.address) e.address = "Required";
    if (!ship.city) e.city = "Required";
    if (!ship.postal) e.postal = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const validatePay = () => {
    if (payMethod !== "card") { setErrors({}); return true; }
    const e = {};
    if (card.num.replace(/\s/g, "").length < 13) e.num = "Enter a valid card number";
    if (!card.name) e.name = "Required";
    if (!/^\d{2}\/\d{2}$/.test(card.exp)) e.exp = "MM/YY";
    if (card.cvc.length < 3) e.cvc = "3-4 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateContact()) return;
    if (step === 2 && !validateShip()) return;
    if (step === 3) return;
    setDone({ ...done, [step]: true });
    setStep(step + 1);
  };

  const submitOrder = () => {
    if (!validatePay()) return;
    const placed = placeOrder({
      total,
      items: state.cart.map((it) => ({ productId: it.productId, qty: it.qty, variant: it.variant })),
    });
    setOrder(placed);
  };

  return (
    <div className="checkout">
      <div className="breadcrumb">
        <a onClick={() => navigate("home")}>Home</a>
        <span className="sep">/</span>
        <span>Checkout</span>
      </div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 64, textTransform: "uppercase", letterSpacing: "-0.005em", marginBottom: 32 }}>
        CHECK<span style={{ color: "var(--accent)" }}>OUT</span>
      </h1>

      <div className="checkout-grid">
        <div>
          {/* Step 1 - Contact */}
          <div className={"checkout-step " + (step === 1 ? "active" : done[1] ? "done collapsed" : "collapsed")}>
            <div className="checkout-step-head">
              <span className="num">1</span>
              <h4>Contact</h4>
              {done[1] && step !== 1 && <button className="edit-btn" onClick={() => setStep(1)}>Edit</button>}
            </div>
            <div className="checkout-step-body">
              <div className="field-group">
                <div className="field">
                  <label>Email</label>
                  <input value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@email.com" />
                  {errors.email && <span className="err">{errors.email}</span>}
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+81 ..." />
                  {errors.phone && <span className="err">{errors.phone}</span>}
                </div>
                <button className="btn primary" onClick={next}>Continue to shipping <Icon name="arrow" /></button>
              </div>
            </div>
          </div>

          {/* Step 2 - Shipping */}
          <div className={"checkout-step " + (step === 2 ? "active" : done[2] ? "done collapsed" : step < 2 ? "collapsed" : "")}>
            <div className="checkout-step-head">
              <span className="num">2</span>
              <h4>Shipping</h4>
              {done[2] && step !== 2 && <button className="edit-btn" onClick={() => setStep(2)}>Edit</button>}
            </div>
            {step >= 2 && (
              <div className="checkout-step-body">
                <div className="field-group">
                  <div className="field-row">
                    <div className="field">
                      <label>First name</label>
                      <input value={ship.firstName} onChange={(e) => setShip({ ...ship, firstName: e.target.value })} />
                      {errors.firstName && <span className="err">{errors.firstName}</span>}
                    </div>
                    <div className="field">
                      <label>Last name</label>
                      <input value={ship.lastName} onChange={(e) => setShip({ ...ship, lastName: e.target.value })} />
                      {errors.lastName && <span className="err">{errors.lastName}</span>}
                    </div>
                  </div>
                  <div className="field">
                    <label>Address</label>
                    <input value={ship.address} onChange={(e) => setShip({ ...ship, address: e.target.value })} placeholder="Street + apartment" />
                    {errors.address && <span className="err">{errors.address}</span>}
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>City</label>
                      <input value={ship.city} onChange={(e) => setShip({ ...ship, city: e.target.value })} />
                      {errors.city && <span className="err">{errors.city}</span>}
                    </div>
                    <div className="field">
                      <label>Postal code</label>
                      <input value={ship.postal} onChange={(e) => setShip({ ...ship, postal: e.target.value })} />
                      {errors.postal && <span className="err">{errors.postal}</span>}
                    </div>
                  </div>
                  <div className="field">
                    <label>Country</label>
                    <select value={ship.country} onChange={(e) => setShip({ ...ship, country: e.target.value })}>
                      {["Japan", "United States", "United Kingdom", "Germany", "France", "Australia", "Canada"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <h6 style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 8 }}>Delivery method</h6>
                  <div className="shipping-options">
                    {[
                      { id: "standard", name: "Standard", time: "5-7 business days", price: subtotal > 99 ? 0 : 9.99 },
                      { id: "express", name: "Express", time: "2-3 business days · DHL", price: 19.99 },
                      { id: "overnight", name: "Overnight", time: "Next business day · Tokyo only", price: 39.99 },
                    ].map((m) => (
                      <div key={m.id} className={"ship-opt" + (shipMethod === m.id ? " active" : "")} onClick={() => setShipMethod(m.id)}>
                        <span className="radio"></span>
                        <div>
                          <div className="ship-name">{m.name}</div>
                          <div className="ship-time">{m.time}</div>
                        </div>
                        <span className="ship-price">{m.price === 0 ? "FREE" : fmt(m.price)}</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn primary" onClick={next}>Continue to payment <Icon name="arrow" /></button>
                </div>
              </div>
            )}
          </div>

          {/* Step 3 - Payment */}
          <div className={"checkout-step " + (step === 3 ? "active" : step < 3 ? "collapsed" : "")}>
            <div className="checkout-step-head">
              <span className="num">3</span>
              <h4>Payment</h4>
            </div>
            {step >= 3 && (
              <div className="checkout-step-body">
                <div className="payment-methods">
                  {[
                    { id: "card", name: "Card" },
                    { id: "paypal", name: "PayPal" },
                    { id: "applepay", name: "Apple Pay" },
                  ].map((m) => (
                    <div key={m.id} className={"pay-method" + (payMethod === m.id ? " active" : "")} onClick={() => setPayMethod(m.id)}>
                      <span style={{ fontSize: 18 }}>{m.id === "card" ? "💳" : m.id === "paypal" ? "P" : ""}</span>
                      <span>{m.name}</span>
                    </div>
                  ))}
                </div>

                {payMethod === "card" ? (
                  <div className="field-group">
                    <div className="field">
                      <label>Card number</label>
                      <input value={card.num} placeholder="4242 4242 4242 4242" onChange={(e) => {
                        const cleaned = e.target.value.replace(/\D/g, "").slice(0, 16);
                        const grouped = cleaned.replace(/(.{4})/g, "$1 ").trim();
                        setCard({ ...card, num: grouped });
                      }} />
                      {errors.num && <span className="err">{errors.num}</span>}
                    </div>
                    <div className="field">
                      <label>Name on card</label>
                      <input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                      {errors.name && <span className="err">{errors.name}</span>}
                    </div>
                    <div className="field-row">
                      <div className="field">
                        <label>Expiry</label>
                        <input value={card.exp} placeholder="MM/YY" onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                          if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                          setCard({ ...card, exp: v });
                        }} />
                        {errors.exp && <span className="err">{errors.exp}</span>}
                      </div>
                      <div className="field">
                        <label>CVC</label>
                        <input value={card.cvc} placeholder="123" onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
                        {errors.cvc && <span className="err">{errors.cvc}</span>}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p style={{ padding: 16, background: "var(--paper-2)", border: "2px solid var(--ink)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
                    You'll be redirected to {payMethod === "paypal" ? "PayPal" : "Apple Pay"} to complete your purchase.
                  </p>
                )}

                <button className="btn primary lg full" style={{ marginTop: 20 }} onClick={submitOrder}>
                  Place order · {fmt(total)} <Icon name="arrow" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <aside className="summary">
          <h4>Order Summary</h4>
          <div className="summary-items">
            {items.map((it) => (
              <div key={it.key} className="summary-item">
                <div className="img">
                  <img src={it.product.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                  <span className="qty-bubble">{it.qty}</span>
                </div>
                <div>
                  <div className="name" style={{ fontFamily: "var(--font-display)", fontSize: 14, textTransform: "uppercase" }}>{it.product.name}</div>
                  <div className="name" style={{ color: "var(--muted)", marginTop: 2 }}>{it.product.series}</div>
                </div>
                <div className="price">{fmt(it.product.price * it.qty)}</div>
              </div>
            ))}
          </div>
          <div className="summary-totals">
            <div className="row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            <div className="row"><span>Shipping</span><span>{shipPrice === 0 ? "FREE" : fmt(shipPrice)}</span></div>
            <div className="row"><span>Tax</span><span>{fmt(tax)}</span></div>
            <div className="row grand"><span>Total</span><span className="accent">{fmt(total)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

window.CheckoutPage = CheckoutPage;
