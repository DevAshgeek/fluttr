import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    localStorage.setItem("fluttr-auth", "true");
    localStorage.setItem("fluttr-user", normalizedEmail);
    window.dispatchEvent(new Event("fluttr-auth-change"));
    setError("");
    navigate("/", { replace: true });
  };

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <div className="login-brand" aria-label="Fluttr">
          <span className="login-brand-mark">F</span>
          <span className="login-brand-name">fluttr</span>
        </div>

        <header className="login-header">
          <h1>Welcome back</h1>
          <p>Sign in to continue listening.</p>
        </header>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        <div className="login-fields">
          <label className="login-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>

          <label className="login-field">
            <span>Password</span>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>
        </div>

        <button
          className="login-submit"
          type="submit"
          disabled={!email.trim() || !password}
        >
          Log in
        </button>
        <div className="login-footer">
          <span>New to Fluttr?</span>
          <Link to="/signup">Create account</Link>
        </div>
      </form>
    </main>
  );
}
