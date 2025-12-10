import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

// Example empty cart image
import emptyCartImage from ".././assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/empty-cart.webp";

// Helper function for currency formatting (Indian Rupee assumed)
const formatPrice = (price) => {
  // Assuming Indian Rupees based on previous code context (₹)
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);
};

function Cart() {
  const { cartItems, removeFromCart, updateItemQuantity, clearCart } =
    useCart();

  const navigate = useNavigate();

  const isEmpty = cartItems.length === 0;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  // Simple flat rate shipping example. Free over 10000.
  const shippingFee = subtotal > 1000 || subtotal === 0 ? 0 : 500;
  const total = subtotal + shippingFee;

  // ------------------------------------------------------
  // 3. LOGIC: Quantity Handlers
  // ------------------------------------------------------
  const handleQuantityChange = (id, change) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;

    const newQuantity = item.quantity + change;

    // Agar new quantity 0 है, तो item remove कर दो।
    if (newQuantity <= 0) {
      handleRemoveItem(id);
    } else {
      updateItemQuantity(id, newQuantity);
    }
  };

  const handleRemoveItem = (id) => {
    toast.warn("Item removed from cart!", {
      position: "top-right",
      autoClose: 1500,
      theme: "colored",
    });
    removeFromCart(id);
  };

  const handleClearCart = () => {
    // Since window.confirm is forbidden, we use a custom toast notification
    // which calls clearCart (which itself shows an info toast).
    clearCart();
  };

  const handleProceedToCheckout = () => {
    toast.info("Proceeding to Checkout...", {
      position: "top-right",
      autoClose: 1500,
    });
    setTimeout(() => navigate("/checkout"), 1000);
  };
  const CartItemCard = ({ item }) => {
    // Safely access image. Using placeholder if not found.
    const imageSrc = Array.isArray(item.images)
      ? item.images[0]
      : item.images || "https://placehold.co/100x100";
    const itemTotal = item.price * item.quantity;

    return (
      <div
        className="d-flex p-3 mb-4 border rounded-lg shadow-sm bg-white"
        style={{ borderRadius: "10px" }}
      >
        {/* Left Section: Image and Details */}
        <div className="d-flex gap-4 w-75">
          {/* Image */}
          <img
            src={imageSrc}
            alt={item.title}
            className="rounded-lg object-cover"
            style={{ width: "100px", height: "100px" }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/100x100";
            }}
          />

          {/* Title and Controls */}
          <div className="d-flex flex-column justify-content-between">
            <h5 className="mb-1 fw-bold text-dark">{item.title}</h5>

            {/* Quantity and Remove Container */}
            <div className="d-flex align-items-center mt-2 gap-3">
              {/* Quantity Controls */}
              <div className="d-flex align-items-center border rounded-pill overflow-hidden shadow-sm">
                <button
                  className="btn btn-sm btn-outline-dark border-0"
                  onClick={() => handleQuantityChange(item.id, -1)}
                  disabled={item.quantity <= 1} // Quantity can't go below 1
                >
                  -
                </button>
                <span className="px-3 fw-semibold text-dark">
                  {item.quantity}
                </span>
                <button
                  className="btn btn-sm btn-outline-dark border-0"
                  onClick={() => handleQuantityChange(item.id, 1)}
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                className="btn btn-sm btn-link text-danger text-decoration-none fw-semibold"
                onClick={() => handleRemoveItem(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        </div>

        {/* Right Section: Item Price */}
        <div className="d-flex flex-column align-items-end justify-content-center w-25">
          <p className="mb-0 fw-bold text-lg" style={{ fontSize: "1.25rem" }}>
            {formatPrice(itemTotal)}
          </p>
          <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
            ({formatPrice(item.price)} each)
          </p>
        </div>
      </div>
    );
  };

  // ------------------------------------------------------
  // MAIN RENDER
  // ------------------------------------------------------
  return (
    <div>
      <Header />

      {isEmpty ? (
        /* -------------------- EMPTY CART UI -------------------- */
        <div className="container d-flex flex-column justify-content-center align-items-center my-5 text-center">
          <h1 className="mb-4 fw-semibold">Shopping Cart</h1>
          <div className="d-flex flex-column justify-content-center align-items-center">
            <img
              src={emptyCartImage}
              alt="Empty Cart"
              className="img-fluid mb-4"
              style={{ maxWidth: "200px" }}
            />
            <h4 className="fw-semibold mb-2">Your cart is empty.</h4>
            <p
              className="mb-4"
              style={{ fontSize: "1.5rem", color: "#e9718b" }}
            >
              Let's fill it up with some amazing jewellery!
            </p>
            <button
              className="btn d-flex align-items-center gap-2 px-4 py-2"
              style={{ backgroundColor: "#e9718b", color: "#fff" }}
              onClick={() => navigate("/products")} // Navigate to store
            >
              Explore Now
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14"></path>
                <path d="M12 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      ) : (
        /* -------------------- CART ITEMS UI (New Two-Column Layout) -------------------- */
        <div className="container my-5">
          <h1 className="mb-4 fw-semibold">Shopping Cart</h1>

          <div className="row">
            {/* Left Column: Cart Items (8/12 on large screens) */}
            <div className="col-lg-8 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-semibold text-muted">
                  {cartItems.length} unique items currently in cart.
                </span>
                <button
                  className="btn btn-link text-danger text-decoration-none fw-semibold"
                  onClick={handleClearCart}
                >
                  Clear All
                </button>
              </div>

              {/* Map Cart Items */}
              {cartItems.map((item) => (
                <CartItemCard key={item.id} item={item} />
              ))}
            </div>

            {/* Right Column: Price Summary (4/12 on large screens) */}
            <div className="col-lg-4">
              {/* Sticky Price Card */}
              <div
                className="card mb-4 p-4"
                style={{ top: "55px", borderRadius: "10px" }}
              >
                <h4 className="fw-bold mb-3 border-bottom pb-2">
                  Price Details
                </h4>

                {/* Subtotal */}
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="fw-semibold">{formatPrice(subtotal)}</span>
                </div>

                {/* Shipping */}
                <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                  <span>Shipping Fee</span>
                  {shippingFee === 0 ? (
                    <span className="text-success fw-semibold">FREE</span>
                  ) : (
                    <span className="fw-semibold">
                      {formatPrice(shippingFee)}
                    </span>
                  )}
                </div>

                {/* Total */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-bold mb-0">Total Amount</h5>
                  <h5 className="fw-bold mb-0 text-success">
                    {formatPrice(total)}
                  </h5>
                </div>

                {/* Checkout Button */}
                <button
                  type="button"
                  className="btn btn-lg w-100 py-3 text-white fw-bold"
                  style={{ backgroundColor: "#e9718b" }}
                  onClick={handleProceedToCheckout}
                >
                  Proceed to Checkout
                </button>

                <p
                  className="text-center text-muted mt-2"
                  style={{ fontSize: "0.8rem" }}
                >
                  {/* Placeholder for savings */}
                  You can save more on your next order!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Cart;
