import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../login/Login.css";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim();

    if (name.trim().length < 3) {
      setError("Enter your name.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    localStorage.setItem("fluttr-auth", "true");
    localStorage.setItem("fluttr-user", normalizedEmail);
    localStorage.setItem("fluttr-name", name.trim());
    window.dispatchEvent(new Event("fluttr-auth-change"));
    navigate("/", { replace: true });
  };

  const isDisabled =
    !name.trim() || !email.trim() || !password || !confirmPassword;

  return (
    <main className="login-page">
      <form
        className="login-card signup-card"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="login-brand" aria-label="Fluttr">
          <span className="login-brand-mark">F</span>
          <span className="login-brand-name">fluttr</span>
        </div>

        <header className="login-header">
          <h1>Create account</h1>
          <p>Join Fluttr and start listening.</p>
        </header>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        <div className="login-fields">
          <label className="login-field">
            <span>Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              autoComplete="name"
              required
            />
          </label>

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
                placeholder="Create a password"
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <label className="login-field">
            <span>Confirm password</span>
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Repeat your password"
              autoComplete="new-password"
              required
            />
          </label>
        </div>

        <button className="login-submit" type="submit" disabled={isDisabled}>
          Create account
        </button>
        <div className="login-footer">
          <span>Already have an account?</span>
          <Link to="/login">Log in</Link>
        </div>
      </form>
    </main>
  );
}
