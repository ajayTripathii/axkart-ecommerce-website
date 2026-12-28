import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Gift,
  Truck,
  RotateCcw,
  Heart,
  Sparkles,
  Zap,
  Mail,
  ChevronDown,
  Smartphone,
  ShieldCheck,
  UserCheck,
  ShoppingCart,
  Lock,
  User as UserIcon,
  Phone,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "../auth.jsx";
import { apiFetch } from "../api.js";

const FAQS = [
  [
    "How do I login to my AXKART account?",
    "Enter your registered email or 10-digit mobile number and your password to sign in instantly.",
  ],
  [
    "I don't have an account yet.",
    "Switch to the 'Create Account' tab, fill in your name, email, mobile and a password — you're in!",
  ],
  [
    "Is my data safe?",
    "Your session is stored locally on this device. You can log out anytime from the header or your account page.",
  ],
  [
    "Is registration mandatory to place an order?",
    "Yes, an account helps you track orders, manage returns, and earn AXKART Rewards.",
  ],
];

export default function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    identifier: "",
    password: "",
    name: "",
    email: "",
    phone: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [otpEmail, setOtpEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetTarget, setResetTarget] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [resetPass, setResetPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const navigate = useNavigate();
  const { login, register, loginWithOtp } = useAuth();

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
    setError("");
  }

  async function handleLogin(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const res = await login({ identifier: form.identifier, password: form.password });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    navigate("/account");
  }

  async function handleRegister(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const res = await register(form);
    setLoading(false);
    if (!res.ok) return setError(res.error);
    navigate("/account");
  }

  function handleGoogle() {
    setInfo("Google sign-in requires a Google OAuth client ID and backend verification setup. Password and OTP sign-in are available.");
  }

  async function handleEmailOtp() {
    if (loading) return;
    const email = (otpEmail || form.identifier).trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter your registered email address to receive an OTP.");
      return;
    }
    setLoading(true);
    setError("");
    const res = await apiFetch("/api/otp/email/send", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setOtpEmail(email);
    setOtpSent(true);
    setInfo(res.data.testOtp ? `Development test OTP: ${res.data.testOtp}` : "OTP sent. Please check your inbox.");
  }

  async function handleSendResetOtp(e) {
    e.preventDefault();
    if (loading) return;
    const email = resetTarget.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter your registered email address to reset your password.");
      return;
    }
    setLoading(true);
    setError("");
    setInfo("");
    const res = await apiFetch("/api/otp/email/send", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setResetSent(true);
    setInfo(res.data.testOtp ? `Development test OTP: ${res.data.testOtp}` : "Reset OTP sent to your email.");
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    const res = await apiFetch("/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({
        channel: "email",
        email: resetTarget.trim().toLowerCase(),
        otp: resetOtp,
        newPassword: resetPass,
      }),
    });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setInfo(res.data?.message || "Password reset successful. Please login.");
    setMode("login");
    setResetSent(false);
    setResetOtp("");
    setResetPass("");
  }

  async function verifyEmailOtp(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const res = await loginWithOtp({ channel: "email", email: otpEmail, otp: otpCode });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    navigate("/account");
  }

  return (
    <div className="container page-stack">
      <div className="breadcrumb">
        <Link to="/">Home</Link> <ChevronRight size={14} />{" "}
        <span>Login / Register</span>
      </div>

      <div className="auth-split">
        <div className="auth-welcome auth-welcome-fullbleed">
          <img
            src="/assets/login-hero.jpg"
            alt="Welcome to AXKART Shopping"
            className="auth-bg-full"
          />
          <div className="auth-overlay-grad" />
          <div className="auth-welcome-copy">
            <h1>
              Welcome to <span>AXKART</span>
            </h1>
            <em className="auth-tag">Shop Smart. Live Better.</em>
            <p>
              Login or create a new account to shop your favourite products,
              track orders, manage returns and get exclusive deals.
            </p>
            <ul className="auth-perks">
              <li>
                <Gift size={16} /> Exclusive Member Offers
              </li>
              <li>
                <Truck size={16} /> Track Orders in Real Time
              </li>
              <li>
                <RotateCcw size={16} /> Easy Returns &amp; Replacements
              </li>
              <li>
                <Heart size={16} /> Save to Wishlist
              </li>
              <li>
                <Sparkles size={16} /> Personalized Recommendations
              </li>
              <li>
                <Zap size={16} /> Faster &amp; Secure Checkout
              </li>
            </ul>
          </div>
        </div>

        <div className="auth-form-card">
          <div className="auth-tabs">
            <button
              type="button"
              className={mode === "login" ? "on" : ""}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              <LogIn size={14} /> Login
            </button>
            <button
              type="button"
              className={mode === "register" ? "on" : ""}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              <UserPlus size={14} /> Create Account
            </button>
          </div>

          {mode === "login" ? (
            <>
              <h2>Login to Your Account</h2>
              <p className="muted-p">
                Access your orders, wishlist, addresses and more.
              </p>
              <form onSubmit={handleLogin} className="auth-form">
                <div className="field-row">
                  <UserIcon size={15} className="field-ico" />
                  <input
                    type="text"
                    required
                    placeholder="Email or 10-digit Mobile Number"
                    value={form.identifier}
                    onChange={(e) => set("identifier", e.target.value)}
                  />
                </div>
                <div className="field-row">
                  <Lock size={15} className="field-ico" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                  />
                  <button
                    type="button"
                    className="field-eye"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {error && (
                  <p className="auth-error fk-inline-ico" role="alert">
                    <AlertTriangle size={14} /> {error}
                  </p>
                )}
                <div className="auth-forgot-row">
                  <button
                    type="button"
                    className="auth-forgot-link"
                    onClick={() => {
                      setMode("forgot");
                      setError("");
                      setInfo("");
                      if (/\S+@\S+\.\S+/.test(form.identifier)) {
                        setResetTarget(form.identifier.trim().toLowerCase());
                      }
                    }}
                  >
                    Forgot password?
                  </button>
                </div>
                <button type="submit" className="btn-blue block lg" disabled={loading}>
                  {loading ? "Signing in..." : "Login →"}
                </button>
              </form>
              <div className="auth-demo-hint">
                <b>Demo:</b> <code>suraj@axkart.in</code> /{" "}
                <code>axkart123</code>
                <button
                  type="button"
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      identifier: "suraj@axkart.in",
                      password: "axkart123",
                    }))
                  }
                >
                  Fill demo
                </button>
              </div>
            </>
          ) : mode === "forgot" ? (
            <>
              <h2>Reset Your Password</h2>
              <p className="muted-p">
                Verify your email with a 6-digit OTP to set a new password.
              </p>
              {!resetSent ? (
                <form onSubmit={handleSendResetOtp} className="auth-form">
                  <div className="field-row">
                    <Mail size={15} className="field-ico" />
                    <input
                      type="email"
                      required
                      placeholder="Registered Email Address"
                      value={resetTarget}
                      onChange={(e) => {
                        setResetTarget(e.target.value);
                        setError("");
                      }}
                    />
                  </div>
                  {error && (
                    <p className="auth-error fk-inline-ico" role="alert">
                      <AlertTriangle size={14} /> {error}
                    </p>
                  )}
                  <button type="submit" className="btn-blue block lg" disabled={loading}>
                    {loading ? "Sending OTP..." : "Send Reset OTP →"}
                  </button>
                  <button
                    type="button"
                    className="auth-forgot-link"
                    onClick={() => {
                      setMode("login");
                      setError("");
                    }}
                  >
                    ← Back to Login
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPassword} className="auth-form">
                  <div className="field-row">
                    <ShieldCheck size={15} className="field-ico" />
                    <input
                      inputMode="numeric"
                      maxLength={6}
                      required
                      placeholder="Enter 6-digit OTP"
                      value={resetOtp}
                      onChange={(e) => {
                        setResetOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                        setError("");
                      }}
                    />
                  </div>
                  <div className="field-row">
                    <Lock size={15} className="field-ico" />
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      minLength={6}
                      placeholder="New Password (min 6 characters)"
                      value={resetPass}
                      onChange={(e) => {
                        setResetPass(e.target.value);
                        setError("");
                      }}
                    />
                    <button
                      type="button"
                      className="field-eye"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label="Toggle password visibility"
                    >
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {error && (
                    <p className="auth-error fk-inline-ico" role="alert">
                      <AlertTriangle size={14} /> {error}
                    </p>
                  )}
                  <button type="submit" className="btn-orange block lg" disabled={loading}>
                    {loading ? "Resetting..." : "Update Password →"}
                  </button>
                  <button
                    type="button"
                    className="auth-forgot-link"
                    onClick={() => {
                      setResetSent(false);
                      setMode("login");
                      setError("");
                    }}
                  >
                    ← Back to Login
                  </button>
                </form>
              )}
            </>
          ) : (
            <>
              <h2>Create Your AXKART Account</h2>
              <p className="muted-p">
                Register in seconds — name, email, mobile &amp; password.
              </p>
              <form onSubmit={handleRegister} className="auth-form">
                <div className="field-row">
                  <UserIcon size={15} className="field-ico" />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </div>
                <div className="field-row">
                  <Mail size={15} className="field-ico" />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                </div>
                <div className="field-row">
                  <Phone size={15} className="field-ico" />
                  <span className="field-prefix">🇮🇳 +91</span>
                  <input
                    type="tel"
                    required
                    maxLength={14}
                    placeholder="10-digit Mobile Number"
                    value={form.phone}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "");
                      const clean =
                        digits.length === 12 && digits.startsWith("91")
                          ? digits.slice(2)
                          : digits.length === 11 && digits.startsWith("0")
                            ? digits.slice(1)
                            : digits;
                      set("phone", clean.slice(0, 10));
                    }}
                  />
                </div>
                <div className="field-row">
                  <Lock size={15} className="field-ico" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    minLength={6}
                    placeholder="Password (min 6 characters)"
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                  />
                  <button
                    type="button"
                    className="field-eye"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {error && (
                  <p className="auth-error fk-inline-ico" role="alert">
                    <AlertTriangle size={14} /> {error}
                  </p>
                )}
                <button type="submit" className="btn-orange block lg">
                  Create Account →
                </button>
              </form>
            </>
          )}

          <div className="or-divider">
            <span>OR</span>
          </div>

          <button type="button" className="oauth-btn" onClick={handleGoogle}>
            <span className="g-ico">G</span> Continue with Google
          </button>
          <button type="button" className="oauth-btn" onClick={handleEmailOtp} disabled={loading}>
            <Mail size={16} /> {loading ? "Please wait..." : "Send Email OTP"}
          </button>
          {otpSent && (
            <form className="auth-form" onSubmit={verifyEmailOtp}>
              <div className="field-row">
                <Mail size={15} className="field-ico" />
                <input type="email" value={otpEmail} onChange={(e) => setOtpEmail(e.target.value)} placeholder="Registered email" required />
              </div>
              <div className="field-row">
                <ShieldCheck size={15} className="field-ico" />
                <input inputMode="numeric" maxLength={6} value={otpCode} onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter 6-digit OTP" required />
              </div>
              <button type="submit" className="btn-blue block" disabled={loading}>Verify OTP &amp; Login</button>
            </form>
          )}
          {info && <p className="auth-info">ℹ {info}</p>}

          <p className="auth-legal">
            By continuing, you agree to AXKART&apos;s{" "}
            <Link to="/legal-documents">Terms of Use</Link> and{" "}
            <Link to="/legal-documents">Privacy Policy</Link>.
          </p>
        </div>
      </div>

      {/* Why Create an Account */}
      <div className="section-card center-head">
        <h2>
          Why Create an Account on <span>AXKART?</span>
        </h2>
        <p>
          Unlock a smarter, faster and more personalized shopping experience.
        </p>
        <div className="six-perks-grid">
          {[
            [
              <Gift key="g" size={20} />,
              "Member Offers",
              "Get exclusive deals and early access",
            ],
            [
              <Truck key="t" size={20} />,
              "Order Tracking",
              "Track, manage and get real-time updates",
            ],
            [
              <Heart key="h" size={20} />,
              "Wishlist",
              "Save your favorite products for later",
            ],
            [
              <Zap key="z" size={20} />,
              "Faster Checkout",
              "Quick and secure shopping experience",
            ],
            [
              <RotateCcw key="r" size={20} />,
              "Easy Returns",
              "Hassle-free returns and replacements",
            ],
            [
              <Sparkles key="s" size={20} />,
              "Personalized Recommendations",
              "Discover products you'll love",
            ],
          ].map(([ico, title, sub]) => (
            <div key={title} className="perk-tile">
              <span className="perk-ico">{ico}</span>
              <b>{title}</b>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="section-card center-head">
        <h2>Login / Registration — How It Works?</h2>
        <div className="how-steps">
          <div className="how-card">
            <Smartphone size={22} />
            <b>Enter Email / Mobile</b>
            <small>Use your registered email or mobile.</small>
          </div>
          <div className="how-card">
            <ShieldCheck size={22} />
            <b>Secure Login</b>
            <small>Your session stays on this device.</small>
          </div>
          <div className="how-card">
            <UserCheck size={22} />
            <b>Create Account</b>
            <small>Register with name, email &amp; mobile.</small>
          </div>
          <div className="how-card">
            <ShoppingCart size={22} />
            <b>Start Shopping</b>
            <small>Explore, shop and enjoy exclusive benefits!</small>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="section-card">
        <div className="sec-head">
          <h2>Frequently Asked Questions</h2>
          <Link to="/contact" className="sec-link">
            View All FAQs →
          </Link>
        </div>
        <div className="faq-grid">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="faq-item">
              <button
                type="button"
                className="faq-q"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <span>Q. {q}</span>
                <ChevronDown size={16} />
              </button>
              {openFaq === i && <p className="faq-a">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
