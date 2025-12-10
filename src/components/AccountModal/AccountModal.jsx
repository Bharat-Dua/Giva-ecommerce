import React, { useEffect, useRef, useState } from "react";
import "./AccountModal.css";

function readEmailFromLocalStorage() {
  // Try common places to store user email
  try {
    // plain email key
    const email = localStorage.getItem("email");
    if (email) return email;

    // user object as JSON
    const userJson =
      localStorage.getItem("user") || localStorage.getItem("currentUser");
    if (userJson) {
      try {
        const parsed = JSON.parse(userJson);
        if (parsed && (parsed.email || parsed.username))
          return parsed.email || parsed.username;
      } catch {}
    }

    // token-only case: sometimes email stored under profile or profileEmail
    const profileEmail =
      localStorage.getItem("profileEmail") || localStorage.getItem("userEmail");
    if (profileEmail) return profileEmail;

    // fallback: no email saved
    return null;
  } catch (err) {
    return null;
  }
}

export default function AccountModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setEmail(readEmailFromLocalStorage());
  }, []);

  // Close on outside click
  useEffect(() => {
    function onDocumentClick(e) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onDocumentClick);
    document.addEventListener("touchstart", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocumentClick);
      document.removeEventListener("touchstart", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function toggleOpen() {
    setOpen((v) => !v);
  }

  function handleLetsGo() {
    // TODO: hook in navigation or login flow
    console.log("Let's go clicked (email):", email);
    // small UX: close modal
    setOpen(false);
  }

  return (
    <div className="account-modal-root" ref={wrapperRef}>
      <button
        className={`account-avatar-btn ${open ? "open" : ""}`}
        onClick={toggleOpen}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Account"
        type="button"
      >
        {/* simple avatar: use first letter of email or icon */}
        <span className="avatar-content">
          {email ? email.charAt(0).toUpperCase() : "U"}
        </span>
      </button>

      {open && (
        <div className="account-popup" role="dialog" aria-modal="false">
          <div className="account-popup-inner">
            <div className="account-popup-top">
              <div className="account-avatar-large" aria-hidden>
                <span>{email ? email.charAt(0).toUpperCase() : "U"}</span>
              </div>
              <div className="account-info">
                <div className="account-email">{email || "No email saved"}</div>
                <div className="account-sub">Continue to your account</div>
              </div>
            </div>

            <div className="account-actions">
              <button className="btn-letsgo" onClick={handleLetsGo}>
                Let's go
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
