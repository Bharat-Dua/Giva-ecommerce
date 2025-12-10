import React, { useState } from "react";
import "./Login.css";
import axios from "axios";

const SEND_USERDETAILS_LOGIN_API_URL =
  "https://api.escuelajs.co/api/v1/auth/login";
function Login() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(SEND_USERDETAILS_LOGIN_API_URL, {
        userName,
        email,
        password,
      });

      const { access_token } = response.data;
      console.log("accesstoken", access_token);
      // console.log(response);
      // console.log(response.data);
      localStorage.setItem("token", access_token);
    } catch (error) {
      // console.error(error);
      setError("login failed");
    } finally {
      setLoading(false);
    }
    // replace with real submit logic
    // console.log("Submit:", { userName, email, password });
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center">
      <div className="login-container text-center p-4">
        {/* Heading */}
        <h5 className="mb-2 login-title">Welcome back — sign in to continue</h5>
        <p className="text-muted mb-4">
          Use your email and password to access your account.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Accessible user input */}
          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="error-message mb-3"
            >
              {error}
            </div>
          )}
          {/* Name Input */}
          <div className="login-input-wrapper mb-3">
            <input
              type="text"
              placeholder="Enter your name"
              className="login-input"
              name="username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          {/* Email Input */}
          <div className="login-input-wrapper mb-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="login-input"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          {/* Password Input + Eye Toggle */}
          <div className="login-input-wrapper mb-3 password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="login-input password-input"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            {/* Eye toggle button (type="button" to avoid submitting) */}
            <button
              type="button"
              className="eye-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((s) => !s)}
            >
              {/* Inline SVG: eye / eye-off */}
              {showPassword ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M17.94 17.94L6.06 6.06"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.88 9.88A3 3 0 1114.12 14.12 3 3 0 019.88 9.88z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.39 12.5C3.61 9.6 6.69 7 12 7c2.03 0 3.7.43 5.09 1.14"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21.61 11.5C20.39 14.4 17.31 17 12 17c-2.03 0-3.7-.43-5.09-1.14"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Login Button */}
          <button
            className="login-btn"
            type="submit"
            aria-label="Log in"
            disabled={loading}
          >
            <span>{loading ? "Logging In..." : "login"}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12H19"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 5L19 12L12 19"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>

        {/* Divider */}
        <div className="divider text-muted my-3 d-flex align-items-center">
          <span className="flex-grow-1 line"></span>
          <span className="px-2 small">Or Login Using</span>
          <span className="flex-grow-1 line"></span>
        </div>

        {/* WhatsApp Button (unchanged) */}
        <div className="d-flex align-items-center justify-content-center mb-3">
          <button
            className="whatsapp-btn"
            onClick={() => console.log("Login with WhatsApp")}
          >
            {/* ...existing SVG and text... */}
            <svg
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {" "}
              {/* ...path... */}{" "}
            </svg>
            <p>WhatsApp</p>
          </button>
        </div>

        {/* Links */}
        <a href="/" className="trouble-login d-block mb-2">
          Having trouble logging in.
        </a>

        <p className="policy-text small text-muted ">
          I accept that I have read & understood
          <br />
          <a href="/" className="policy-link">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="/.vscode/" className="policy-link">
            T&Cs
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export default Login;
