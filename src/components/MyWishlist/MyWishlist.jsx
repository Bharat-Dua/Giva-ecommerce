import React, { useState } from "react";
import "./MyWishlist.css";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishList } from "../../context/WishListContext";
// components
import CatergoryCarousel from "../CategoryCarousel/CategoryCarousel";
// images
import emptyWishlistImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/mywishlist-image.webp";

function WishlistItemCard({ item }) {
  const { removeFromWishlist } = useWishList();
  const { addToCart } = useCart();

  const imageSrc = Array.isArray(item.images) ? item.images[0] : item.images;

  function handleMoveToCart() {
    addToCart(item);
    removeFromWishlist(item.id);
    toast.success(`${item.title} moved to Cart!`, { autoClose: 2000 });
  }
  return (
    <div className="card shadow-sm h-100 p-3" style={{ minWidth: 250 }}>
      {/* product image and link */}
      <Link
        to={`/productDetails/${item.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img
          src={imageSrc}
          alt={item.title}
          className="card-img-top"
          style={{ height: "200px", objectFit: "contain" }}
        />
      </Link>
      {/* prouct details */}
      <div className="card-body d-flex flex-column p-0 pt-3">
        <h5 className="card-title mb-1 text-truncate" title={item.title}>
          {item.title}
        </h5>
        <p className="card-text fw-bold mb-3">₹{item.price}</p>
        {/* buttons : remove and move to cart */}
        <div className="d-flex gap-2 mt-auto">
          <button
            className="btn btn-outline-secondary w-50"
            onClick={() => removeFromWishlist(item.id)}
          >
            Remove
          </button>
          <button
            className="btn w-50"
            onClick={handleMoveToCart}
            style={{ background: "#e9718b", color: "#fff" }}
          >
            Move to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
// when Wishlist is empty content
function EmptyWishlistContent({ navigate }) {
  return (
    <div className="text-center mt-4">
      {/* Heading */}
      <h2 className="mb-2 fw-semibold">It feels so empty in here</h2>

      {/* Paragraph */}
      <p className="text-muted mb-4" style={{ fontSize: "1.6rem" }}>
        Make a wish!
      </p>

      {/* Image and Button Wrapper */}
      <div className="image-btn-wrapper d-flex flex-column justify-content-center align-items-center">
        <img
          src={emptyWishlistImage}
          alt="Empty Wishlist"
          className="img-fluid mb-4"
          style={{ maxWidth: "200px" }}
        />
        <button
          className="btn  px-4 py-2"
          style={{ background: "#e9718b", color: "#fff" }}
          onClick={() => navigate("/products")}
        >
          Start Shopping
        </button>
      </div>
    </div>
  );
}

// Recently Viewed content
function RecentViewContent() {
  return (
    <div className="text-center mt-4">
      <h2 className="mb-2 fw-semibold">
        People are viewing our best collections!
      </h2>
      <p className="text-muted mb-4" style={{ fontSize: "1.6rem" }}>
        Explore our collections
      </p>
      <button
        className="btn  px-4 py-2"
        style={{ background: "#e9718b", color: "#fff" }}
      >
        Start Exploring
      </button>
    </div>
  );
}

function MyWishlist() {
  const [activeTab, setActiveTab] = useState("wishlist");
  const navigate = useNavigate();

  const { wishlistItems, totalWishlistItemsCount, clearWishlist } =
    useWishList();
  function renderTabContent() {
    if (activeTab === "wishlist") {
      if (totalWishlistItemsCount === 0) {
        return <EmptyWishlistContent navigate={navigate} />;
      }

      return (
        <div className="w-100">
          <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
            <h3 className="fw-bold m-0">
              My Wishlist ({totalWishlistItemsCount}{" "}
              {totalWishlistItemsCount === 1 ? "Item" : "Items"})
            </h3>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={clearWishlist}
            >
              Clear All
            </button>
          </div>

          <div className="row g-4 justify-content-center">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
              >
                <WishlistItemCard item={item} />
              </div>
            ))}
          </div>
        </div>
      );
    } else if (activeTab === "recent") {
      return <RecentViewContent />;
    }
  }
  return (
    <>
      <div className="container d-flex flex-column justify-content-center align-items-center  mt-4">
        {/* ✅ Tab buttons wrapper */}
        <div className="d-flex gap-3 mb-3">
          <button
            className={`tab-btn ${activeTab === "wishlist" ? "active" : ""}`}
            onClick={() => setActiveTab("wishlist")}
          >
            My Wishlist ({totalWishlistItemsCount})
          </button>

          <button
            className={`tab-btn ${activeTab === "recent" ? "active" : ""}`}
            onClick={() => setActiveTab("recent")}
          >
            Recently Viewed
          </button>
        </div>

        {/* ✅ Content below buttons */}
        <div className="tab-content w-100 d-flex justify-content-center mt-4 mb-5">
          {renderTabContent()}
        </div>
      </div>
      <CatergoryCarousel />
    </>
  );
}

export default MyWishlist;
