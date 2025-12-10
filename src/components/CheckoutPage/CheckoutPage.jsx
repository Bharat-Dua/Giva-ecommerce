// CheckoutPage.jsx
import React, { useEffect, useState } from "react";
import "./CheckoutPage.css";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import UserInputForm from "../UserInputForm/UserInputForm";
import { useCart } from "../../context/CartContext";
import { MapPin, ShoppingCart, CheckCircle, Package } from "lucide-react";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { toast } from "react-toastify";

/* ---------- constants & helpers ---------- */
const STORAGE_KEY = "checkoutDetails";

// const EMPTY_ADDR = {
//   fullName: "",
//   email: "",
//   mobileNumber: "",
//   pincode: "",
//   locality: "",
//   fullAddress: "",
//   city: "",
//   state: "",
// };

const calcTotals = (items) => {
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 40;
  return { subtotal, shipping, total: subtotal + shipping };
};

/* ---------- OrderSummary (kept) ---------- */
const OrderSummary = ({ items = [], totals = {}, address }) => (
  <div className="p-4 bg-white rounded-3 shadow-lg border border-light order-summary-sticky">
    <h2 className="fs-5 fw-bold mb-4 text-dark d-flex align-items-center">
      <ShoppingCart size={20} className="me-2 text-primary" /> Order Summary
    </h2>

    <div className="small mb-3" style={{ maxHeight: 250, overflowY: "auto" }}>
      {items.map((it) => (
        <div
          key={it.id}
          className="d-flex justify-content-between text-secondary border-bottom border-light border-dashed py-1"
        >
          <span className="text-truncate pe-2">
            {it.title} ({it.quantity})
          </span>
          <span className="fw-medium text-dark">
            ₹{(it.price * it.quantity).toFixed(2)}
          </span>
        </div>
      ))}
    </div>

    <div className="pt-3 border-top border-secondary-subtle small">
      <div className="d-flex justify-content-between mb-1">
        <span className="text-muted">Subtotal:</span>
        <span className="fw-semibold text-dark">
          ₹{(totals.subtotal || 0).toFixed(2)}
        </span>
      </div>
      <div className="d-flex justify-content-between">
        <span className="text-muted">Shipping:</span>
        <span className="fw-semibold text-dark">
          ₹{(totals.shipping || 0).toFixed(2)}
        </span>
      </div>
    </div>

    <div className="pt-3 border-top border-primary-subtle d-flex justify-content-between align-items-center fs-5 fw-bold text-dark mt-3">
      <span>Total:</span>
      <span>₹{(totals.total || 0).toFixed(2)}</span>
    </div>

    {address && (
      <div className="mt-4 p-3 bg-primary bg-opacity-10 rounded-3 small">
        <h4 className="fw-bold d-flex align-items-center mb-1">
          <MapPin size={16} className="me-1" /> Shipping To:
        </h4>
        <p className="text-secondary mb-0">{address.fullName}</p>
        <p className="text-secondary mb-0">
          {address.fullAddress}, {address.locality}, {address.city} -{" "}
          {address.pincode}
        </p>
        <p className="text-secondary fw-medium mb-0">
          Contact: {address.mobileNumber} ({address.email})
        </p>
      </div>
    )}
  </div>
);

/* ---------- AddressList (kept) ---------- */
function AddressList({
  addresses,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
  onAdd,
}) {
  const formatSmall = (a) =>
    [a.locality, a.fullAddress, a.city, a.state, a.pincode]
      .filter(Boolean)
      .join(", ");

  return (
    <div>
      <h5 className="mb-3">Choose a delivery address</h5>

      {addresses.map((addr) => (
        <label
          key={addr.id}
          className={`d-flex align-items-start p-3 mb-3 border rounded ${
            selectedId === addr.id
              ? "border-primary"
              : "border-secondary-subtle"
          }`}
          style={{ cursor: "pointer" }}
          onClick={() => onSelect(addr)}
        >
          <input
            type="radio"
            checked={selectedId === addr.id}
            onChange={() => onSelect(addr)}
            style={{ marginRight: 12, marginTop: 6 }}
          />
          <div style={{ flex: 1 }}>
            <p className="mb-1 fw-semibold">
              {addr.fullName}{" "}
              {addr.mobileNumber && (
                <span style={{ fontWeight: 400 }}>• {addr.mobileNumber}</span>
              )}
            </p>
            <small className="text-muted">{formatSmall(addr)}</small>
            <div className="mt-2">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary me-2"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(addr);
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(addr.id);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </label>
      ))}

      <div>
        <button className="btn btn-link" onClick={onAdd}>
          + Add new address
        </button>
      </div>
    </div>
  );
}

/* ---------- Confirmation view (shown after Place Order) ---------- */
function Confirmation({ totals, address }) {
  return (
    <div className="card shadow-sm border-0 rounded-3 p-5 text-center card-step">
      <div className="d-flex justify-content-center mb-4">
        <CheckCircle size={64} className="text-success-alt" />
      </div>

      <h3 className="display-6 fw-bold text-success-alt mb-2">
        Thank You for Your Purchase!
      </h3>

      <p className="fs-5 text-secondary">
        Your order of{" "}
        <strong className="text-primary">
          ₹{(totals.total || 0).toFixed(2)}
        </strong>{" "}
        has been placed successfully.
      </p>

      <div
        className="border border-dashed border-secondary-subtle p-4 rounded-3 bg-warning-subtle mx-auto mt-4"
        style={{ maxWidth: 420 }}
      >
        <h4 className="fs-5 fw-semibold text-warning-emphasis mb-2 d-flex align-items-center justify-content-center">
          <Package size={20} className="me-2" /> Shipping Confirmation
        </h4>
        <p className="text-dark mb-0">
          We'll process your order shortly. A tracking number will be sent to{" "}
          <strong className="d-block">{address?.email || "your email"}</strong>{" "}
          once it ships.
        </p>
      </div>

      <div className="mt-5">
        <a
          href="/"
          className="btn btn-primary btn-lg px-4 py-2 rounded-pill fw-semibold shadow-sm"
        >
          Continue Shopping
        </a>
      </div>
    </div>
  );
}
// initial initializer
function addressInitializer() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      return parsed;
    } else if (parsed && typeof parsed === "object") {
      const migrated = [{ ...parsed, id: parsed.id ?? Date.now() }];
      try {
        // Persist the migrated data
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      } catch {}
      return migrated;
    }
  } catch (error) {
    console.warn(
      "Invalid checkoutDetails in localStorage. Starting fresh.",
      error
    );
  }
  return [];
}

/* ---------- Main page component (with Place Order logic) ---------- */
export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart() || {};
  const totals = calcTotals(cartItems || []);

  const [selectedId, setSelectedId] = useState(null);
  const [showFormFor, setShowFormFor] = useState(null); // null | "add" | addressObject
  const [step, setStep] = useState(1); // 1 = address/selection, 2 = confirmation
  const [addresses, setAddresses] = useLocalStorage(
    STORAGE_KEY,
    addressInitializer
  );

  // Set initial selected ID once addresses are loaded/migrated.
  useEffect(() => {
    if (addresses.length > 0 && selectedId === null) {
      setSelectedId(addresses[0].id ?? null);
    }
  }, [addresses, selectedId]);

  // to clear the cart after the component renders step 2
  useEffect(() => {
    if (step === 2) {
      if (cartItems && cartItems.length > 0) {
        try {
          clearCart(false);
        } catch (err) {
          console.warn("Failed to clear cart via context:", err);
        }
      }
    }
  }, [step, cartItems, clearCart]);

  const addAddress = (addr) => {
    const withId = { ...addr, id: addr.id ?? Date.now() };
    const next = [...addresses, withId];
    setAddresses(next);
    setSelectedId(withId.id);
    setShowFormFor(null);
  };

  const updateAddress = (updated) => {
    const next = addresses.map((a) => (a.id === updated.id ? updated : a));
    setAddresses(next);
    setSelectedId(updated.id);
    setShowFormFor(null);
  };

  const deleteAddress = (id) => {
    const next = addresses.filter((a) => a.id !== id);
    setAddresses(next);
    if (selectedId === id) setSelectedId(next.length > 0 ? next[0].id : null);
  };

  const selectAddress = (addr) => {
    setSelectedId(addr.id);
  };

  const selectedAddress = addresses.find((a) => a.id === selectedId) ?? null;

  // Place Order handler
  const handlePlaceOrder = () => {
    // guard: require address
    if (!selectedAddress) {
      // simple fallback: do nothing; you can show toast
      // but we will not proceed to place order without address
      return;
    }

    // move to confirmation step
    setStep(2);
    toast.success(`Order Placed Successfully!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
  };

  // If cart empty -> cart-empty UI (early return)
  if (!cartItems || (cartItems.length === 0 && step !== 2)) {
    return (
      <>
        <Header />
        <div className="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-light p-4">
          <h1 className="display-5 fw-bold text-primary mb-3">
            Your Cart is Empty
          </h1>
          <p className="text-secondary mb-4">
            Please add items to your cart before proceeding to checkout.
          </p>
          <a
            href="/"
            className="btn btn-primary px-4 py-2 rounded-pill fw-semibold"
          >
            Start Shopping
          </a>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <div className="container checkout-page my-4">
        <div className="row">
          {/* LEFT: col-lg-8 */}
          <div className="col-lg-8">
            {/* Stepper */}
            <div className="step-container mb-3">
              <div className="step-item text-center">
                <div className={`step-icon ${step >= 1 ? "active" : ""}`}>
                  <MapPin size={18} />
                </div>
                <small
                  className={`mt-2 fw-medium ${
                    step >= 1 ? "text-primary" : "text-secondary"
                  }`}
                >
                  Shipping Info
                </small>
              </div>
              <div
                className={`step-connector ${
                  step > 1 ? "bg-primary" : "bg-secondary bg-opacity-25"
                }`}
              />
              <div className="step-item text-center">
                <div className={`step-icon ${step === 2 ? "active" : ""}`}>
                  <CheckCircle size={18} />
                </div>
                <small
                  className={`mt-2 fw-medium ${
                    step === 2 ? "text-primary" : "text-secondary"
                  }`}
                >
                  Confirmation
                </small>
              </div>
            </div>

            <div className="mt-4">
              {/* Step 1: address selection / form */}
              {step === 1 && (
                <>
                  {addresses.length === 0 && showFormFor === null && (
                    <div className="mb-3">
                      <h3 className="fs-4 fw-semibold">No saved addresses</h3>
                      <p className="text-secondary">
                        Please add a delivery address to proceed.
                      </p>
                      <button
                        className="btn btn-primary"
                        onClick={() => setShowFormFor("add")}
                      >
                        Add Address
                      </button>
                    </div>
                  )}

                  {addresses.length > 0 && showFormFor === null && (
                    <AddressList
                      addresses={addresses}
                      selectedId={selectedId}
                      onSelect={selectAddress}
                      onEdit={(addr) => setShowFormFor(addr)}
                      onDelete={deleteAddress}
                      onAdd={() => setShowFormFor("add")}
                    />
                  )}

                  {(showFormFor === "add" ||
                    (showFormFor && typeof showFormFor === "object")) && (
                    <div className="mt-3">
                      <UserInputForm
                        initial={showFormFor === "add" ? null : showFormFor}
                        onCancel={() => setShowFormFor(null)}
                        onSaved={(addr) => {
                          if (showFormFor === "add") addAddress(addr);
                          else updateAddress(addr);
                        }}
                      />
                    </div>
                  )}

                  {/* {selectedAddress && showFormFor === null && (
                    <div className="mt-4 p-3 bg-white rounded-3 border">
                      <p className="mb-1 fw-semibold">
                        {selectedAddress.fullName} •{" "}
                        {selectedAddress.mobileNumber}
                      </p>
                      <small className="text-muted">
                        {selectedAddress.fullAddress},{" "}
                        {selectedAddress.locality}, {selectedAddress.city} -{" "}
                        {selectedAddress.pincode}
                      </small>
                    </div>
                  )} */}
                </>
              )}

              {/* Step 2: Confirmation */}
              {step === 2 && (
                <div className="mt-4">
                  <Confirmation totals={totals} address={selectedAddress} />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: OrderSummary (col-lg-4) */}
          <div className="col-lg-4">
            {step === 1 && (
              <div className="position-sticky" style={{ top: "200px" }}>
                <OrderSummary
                  items={cartItems}
                  totals={totals}
                  address={selectedAddress}
                />
              </div>
            )}
          </div>
        </div>

        {/* Place Order button area - visible in step 1 */}
        {step === 1 && (
          <div className="d-flex justify-content-end mt-4">
            <button
              className="btn btn-primary btn-lg px-4 py-2 rounded-pill"
              onClick={handlePlaceOrder}
              disabled={!selectedAddress} // require address
              title={
                !selectedAddress
                  ? "Select or add an address first"
                  : "Place order"
              }
            >
              Place Order
            </button>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
