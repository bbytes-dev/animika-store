// =====================================================
// APP ROOT
// =====================================================

function TweaksUi() {
  const [t, setTweak] = window.useTweaks(window.TWEAKS);
  const T = window;
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.dataset.pairing = t.fontPairing;
    document.documentElement.dataset.density = t.density;
  }, [t.accent, t.fontPairing, t.density]);

  return (
    <T.TweaksPanel title="Tweaks">
      <T.TweakSection label="Accent" />
      <T.TweakColor label="Accent" value={t.accent} onChange={(v) => setTweak("accent", v)} />
      <T.TweakSection label="Typography" />
      <T.TweakSelect label="Font pairing" value={t.fontPairing} onChange={(v) => setTweak("fontPairing", v)}
        options={[
          { value: "anton-grotesk", label: "Anton + Grotesk" },
          { value: "bowlby-inter", label: "Bowlby + Inter" },
          { value: "zendots-mono", label: "Zen Dots + Mono" },
          { value: "serif-grotesk", label: "Serif + Grotesk" },
        ]} />
      <T.TweakSection label="Density" />
      <T.TweakRadio label="Layout" value={t.density} onChange={(v) => setTweak("density", v)}
        options={["compact", "comfortable", "spacious"]} />
    </T.TweaksPanel>
  );
}

function ApplyTweaks() {
  // initial apply on mount
  useEffect(() => {
    const t = window.TWEAKS;
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.dataset.pairing = t.fontPairing;
    document.documentElement.dataset.density = t.density;
  }, []);
  return null;
}

function App() {
  const { page } = useStore();

  let content = null;
  switch (page.name) {
    case "home": content = <HomePage />; break;
    case "shop": content = <ShopPage />; break;
    case "product": content = <ProductPage />; break;
    case "checkout": content = <CheckoutPage />; break;
    case "auth": content = <AuthPage />; break;
    case "account": content = <AccountPage />; break;
    default: content = <HomePage />;
  }

  return (
    <div className="app" data-screen-label={page.name}>
      <Header />
      <div style={{ flex: 1 }}>{content}</div>
      <Footer />
      <CartDrawer />
      <Toast />
      <ApplyTweaks />
      <TweaksUi />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StoreProvider>
    <App />
  </StoreProvider>
);
