// =====================================================
// AUTH PAGES — Login & Signup
// =====================================================
function AuthPage() {
  const { login, navigate } = useStore();
  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState({ email: "", password: "", name: "", confirm: "" });
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.password.length < 6) errs.password = "Min 6 characters";
    if (mode === "signup") {
      if (!form.name) errs.name = "Required";
      if (form.password !== form.confirm) errs.confirm = "Passwords don't match";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    login({ name: form.name || form.email.split("@")[0], email: form.email });
    navigate("account");
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <div>
          <div className="logo" style={{ color: "var(--paper)", marginBottom: 32 }}>ANIMIKA <span className="jp">アニミカ</span></div>
          <h1>
            {mode === "signin" ? <>WELCOME<br/><span className="stroke">BACK,</span><br/><span className="accent">SENPAI.</span></> : <>JOIN<br/><span className="stroke">THE</span><br/><span className="accent">DOJO.</span></>}
          </h1>
        </div>
        <div className="perks">
          <div className="perk"><span className="num">01</span>Early access to limited drops</div>
          <div className="perk"><span className="num">02</span>10% off first order · welcome code</div>
          <div className="perk"><span className="num">03</span>Members-only print editions</div>
          <div className="perk"><span className="num">04</span>Free express shipping above $150</div>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-tabs">
          <button className={"auth-tab" + (mode === "signin" ? " active" : "")} onClick={() => setMode("signin")}>Sign In</button>
          <button className={"auth-tab" + (mode === "signup" ? " active" : "")} onClick={() => setMode("signup")}>Create Account</button>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && (
            <div className="field">
              <label>Full name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Hayao Miyazaki" />
              {errors.name && <span className="err">{errors.name}</span>}
            </div>
          )}
          <div className="field">
            <label>Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
            {errors.email && <span className="err">{errors.email}</span>}
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
            {errors.password && <span className="err">{errors.password}</span>}
          </div>
          {mode === "signup" && (
            <div className="field">
              <label>Confirm password</label>
              <input type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} placeholder="••••••••" />
              {errors.confirm && <span className="err">{errors.confirm}</span>}
            </div>
          )}

          {mode === "signin" && (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-mono)", fontSize: 12 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <span className="checkbox"></span>Remember me
              </label>
              <a style={{ textDecoration: "underline", cursor: "pointer" }}>Forgot password?</a>
            </div>
          )}

          <button className="btn primary lg full" type="submit">
            {mode === "signin" ? "Sign in" : "Create account"} <Icon name="arrow" />
          </button>

          <div className="divider">or continue with</div>
          <div className="social-row">
            <button className="social-btn" type="button" onClick={() => { login({ name: "Guest", email: "guest@animika.jp" }); navigate("account"); }}>
              <span style={{ fontWeight: 700 }}>G</span> Google
            </button>
            <button className="social-btn" type="button" onClick={() => { login({ name: "Guest", email: "guest@animika.jp" }); navigate("account"); }}>
              <Icon name="apple" /> Apple
            </button>
          </div>

          {mode === "signup" && (
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.05em", color: "var(--muted)", lineHeight: 1.5 }}>
              By creating an account you agree to our Terms of Service and Privacy Policy. We'll occasionally email you about drops and exclusive offers.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

window.AuthPage = AuthPage;
