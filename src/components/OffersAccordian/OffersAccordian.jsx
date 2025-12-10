import React, { useState } from "react";
import "./OffersAccordian.css";

const offersList = [
  {
    id: "off1",
    title: "💸 FLAT 10% OFF on orders above ₹2499",
    code: "FLAT150",
  },
  {
    id: "off2",
    title: "💸 FLAT 20% OFF on orders above ₹4999",
    code: "FLAT250",
  },
];

export default function OffersAccordion() {
  const [openId, setOpenId] = useState(null);
  const [copied, setCopied] = useState({});

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  const copyCode = async (code, id) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // fallback
      const t = document.createElement("input");
      t.value = code;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      document.body.removeChild(t);
    }
    setCopied((c) => ({ ...c, [id]: true }));
    setTimeout(() => setCopied((c) => ({ ...c, [id]: false })), 1400);
  };

  return (
    <div className="offers-container mt-4 p-3 rounded-3 border">
      <div className="mb-2">
        <span className="fw-semibold">Offers For You</span>{" "}
        <span className="offer_checkout-text" style={{ fontSize: "0.7rem" }}>
          (Can be applied at checkout)
        </span>
      </div>

      <div className="offer-accordion">
        {offersList.map((o) => {
          const isOpen = openId === o.id;
          return (
            <div key={o.id} className="offer-accordion-item mb-2">
              <button
                type="button"
                className={`offer-accordion-header btn w-100 text-start d-flex align-items-center justify-content-between p-2 ${
                  isOpen ? "open" : ""
                }`}
                onClick={() => toggle(o.id)}
                aria-expanded={isOpen}
                aria-controls={`${o.id}-panel`}
              >
                <div className="offer-title small">{o.title}</div>

                <svg
                  className={`offer-chev ${isOpen ? "rot" : ""}`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M6.23 9.21a1 1 0 0 1 1.41 0L12 13.57l4.36-4.36a1 1 0 1 1 1.41 1.41l-5.07 5.07a1 1 0 0 1-1.41 0L6.23 10.62a1 1 0 0 1 0-1.41z"
                    fill="currentColor"
                  />
                </svg>
              </button>

              <div
                id={`${o.id}-panel`}
                className={`offer-accordion-panel ${isOpen ? "expanded" : ""}`}
                aria-hidden={!isOpen}
              >
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-3">
                    <div className="coupon-code px-2 py-1">{o.code}</div>
                    {/* <div className="small text-muted">{o.title}</div> */}
                  </div>

                  <div>
                    <button
                      type="button"
                      className="btn btn-sm copy-btn"
                      onClick={() => copyCode(o.code, o.id)}
                      aria-label={`Copy ${o.code}`}
                    >
                      {copied[o.id] ? "Copied!" : "Copy code"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
