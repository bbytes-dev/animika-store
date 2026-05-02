// =====================================================
// CART DRAWER + CART PAGE
// =====================================================
function CartDrawer() {
  const { cartOpen, setCartOpen, state, updateCartQty, removeFromCart, navigate } = useStore();
  const items = state.cart.map((it) => ({ ...it, product: productById(it.productId) })).filter((it) => it.product);
  const subtotal = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
  const shipping = subtotal > 99 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  const goCheckout = () => { setCartOpen(false); navigate("checkout"); };
  const goShop = () => { setCartOpen(false); navigate("shop"); };

  return (
    <>
      <div className={"drawer-backdrop" + (cartOpen ? " open" : "")} onClick={() => setCartOpen(false)}></div>
      <aside className={"drawer" + (cartOpen ? " open" : "")}>
        <div className="drawer-head">
          <h3>Cart · {items.reduce((a, b) => a + b.qty, 0)}</h3>
          <button className="drawer-close" onClick={() => setCartOpen(false)}><Icon name="close" /></button>
        </div>
        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="big">EMPTY CART</div>
              <p>Nothing here yet. Time to make some choices.</p>
              <button className="btn primary" onClick={goShop}>Start shopping <Icon name="arrow" /></button>
            </div>
          ) : (
            items.map((it) => (
              <div key={it.key} className="cart-item">
                <div className="cart-item-img">
                  <img src={it.product.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div className="cart-item-info">
                  <span className="cart-item-series">{it.product.series}</span>
                  <span className="cart-item-name">{it.product.name}</span>
                  {it.variant && <span className="cart-item-var">
                    {Object.entries(it.variant).map(([k, v]) => `${k}: ${v}`).join(" · ")}
                  </span>}
                  <div className="cart-item-controls">
                    <div className="cart-qty">
                      <button onClick={() => updateCartQty(it.key, it.qty - 1)}>−</button>
                      <span>{it.qty}</span>
                      <button onClick={() => updateCartQty(it.key, it.qty + 1)}>+</button>
                    </div>
                    <button className="cart-remove" onClick={() => removeFromCart(it.key)}>Remove</button>
                  </div>
                </div>
                <span className="cart-item-price">{fmt(it.product.price * it.qty)}</span>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            <div className="cart-row"><span>Shipping</span><span>{shipping === 0 ? "FREE" : fmt(shipping)}</span></div>
            <div className="cart-row total"><span>Total</span><span className="accent">{fmt(total)}</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
              <button className="btn primary full lg" onClick={goCheckout}>Checkout <Icon name="arrow" /></button>
              <button className="btn ghost full" onClick={() => setCartOpen(false)}>Continue shopping</button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

window.CartDrawer = CartDrawer;
