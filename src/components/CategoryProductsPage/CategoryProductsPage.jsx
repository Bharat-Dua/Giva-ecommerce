import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import axios from "axios";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";

import { useWishList } from "../../context/WishListContext";
// -----------------------------------------------
// Filter mapping
// -----------------------------------------------
const FILTERS = {
  all: { price_min: null, price_max: null },
  under100: { price_min: 0, price_max: 100 },
  above100: { price_min: 100, price_max: null },
};

function detectFilter(priceMin, priceMax) {
  if (priceMin === null && priceMax === null) return "all";
  if (priceMin === 0 && priceMax === 100) return "under100";
  if (priceMin === 100 && priceMax === null) return "above100";
  return "all";
}

// Not-filled heart
const HeartOutline = ({ size = 26, color = "#E9718B" }) => (
  <svg
    className="icon icon-heart-outline"
    aria-hidden="true"
    focusable="false"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 30 30"
    width={size}
    height={size}
    fill="none"
  >
    <path
      id="wishlist_icon_outline"
      d="M24.1494 3.97325C23.5629 3.34767 22.8667 2.85142 22.1003 2.51284C21.334 2.17427 20.5126 2 19.6831 2C18.8535 2 18.0321 2.17427 17.2658 2.51284C16.4994 2.85142 15.8032 3.34767 15.2167 3.97325L13.9997 5.27094L12.7826 3.97325C11.5981 2.71022 9.99152 2.00065 8.31633 2.00065C6.64114 2.00065 5.03455 2.71022 3.85001 3.97325C2.66547 5.23628 2 6.94932 2 8.73552C2 10.5217 2.66547 12.2348 3.85001 13.4978L5.06705 14.7955L13.9997 24.32L22.9323 14.7955L24.1494 13.4978C24.7361 12.8725 25.2015 12.1301 25.519 11.313C25.8366 10.4958 26 9.62001 26 8.73552C26 7.85102 25.8366 6.9752 25.519 6.15807C25.2015 5.34095 24.7361 4.59853 24.1494 3.97325Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
  </svg>
);

// Filled heart
const HeartFilled = ({ size = 26, color = "#E9718B" }) => (
  <svg
    className="icon icon-heart-filled"
    aria-hidden="true"
    focusable="false"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 30 30"
    width={size}
    height={size}
    fill={color}
  >
    <path
      id="wishlist_icon_filled"
      d="M24.1494 3.97325C23.5629 3.34767 22.8667 2.85142 22.1003 2.51284C21.334 2.17427 20.5126 2 19.6831 2C18.8535 2 18.0321 2.17427 17.2658 2.51284C16.4994 2.85142 15.8032 3.34767 15.2167 3.97325L13.9997 5.27094L12.7826 3.97325C11.5981 2.71022 9.99152 2.00065 8.31633 2.00065C6.64114 2.00065 5.03455 2.71022 3.85001 3.97325C2.66547 5.23628 2 6.94932 2 8.73552C2 10.5217 2.66547 12.2348 3.85001 13.4978L5.06705 14.7955L13.9997 24.32L22.9323 14.7955L24.1494 13.4978C24.7361 12.8725 25.2015 12.1301 25.519 11.313C25.8366 10.4958 26 9.62001 26 8.73552C26 7.85102 25.8366 6.9752 25.519 6.15807C25.2015 5.34095 24.7361 4.59853 24.1494 3.97325Z"
    ></path>
  </svg>
);

function CategoryProductsPage() {
  const { search, pathname } = useLocation();
  const navigate = useNavigate();
  const { addToCart, isItemInCart } = useCart();
  const [categoryProduct, setCategoryProduct] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("default");

  const { addToWishlist, removeFromWishlist, isItemInWishlist } = useWishList();
  // ---------------------------------------------------
  // 🔥 SINGLE MERGED EFFECT FOR EVERYTHING
  // ---------------------------------------------------
  useEffect(() => {
    const query = new URLSearchParams(search);
    const urlCategorySlug = query.get("categorySlug") || "";
    const urlPriceMin = query.get("price_min");
    const urlPriceMax = query.get("price_max");

    // -----------------------------------------------
    // Step 1: Sync filter state from URL
    // -----------------------------------------------
    const min = urlPriceMin ? Number(urlPriceMin) : null;
    const max = urlPriceMax ? Number(urlPriceMax) : null;
    const detectedFilter = detectFilter(min, max);
    setFilter(detectedFilter);

    // -----------------------------------------------
    // Step 2: Build API URL & fetch data
    // -----------------------------------------------
    async function loadProducts() {
      setLoading(true);

      const params = new URLSearchParams();
      if (urlCategorySlug) params.set("categorySlug", urlCategorySlug);
      if (urlPriceMin) params.set("price_min", urlPriceMin);
      if (urlPriceMax) params.set("price_max", urlPriceMax);

      const baseURL = "https://api.escuelajs.co/api/v1/products";
      const finalURL = params.toString()
        ? `${baseURL}?${params.toString()}`
        : baseURL;

      try {
        const response = await axios.get(finalURL);
        const products = response.data || [];

        // -----------------------------------------------
        // Step 3: Apply sorting (local)
        // -----------------------------------------------
        let sorted = [...products];

        if (sort === "az") {
          sorted.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
        } else if (sort === "za") {
          sorted.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
        }

        setCategoryProduct(products);
        setVisibleProducts(sorted);
      } catch (err) {
        console.error("Failed fetching products", err);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [search, sort]); // 🔥 One dependency that triggers everything

  // ---------------------------------------------------
  // Filter change → Update URL
  // ---------------------------------------------------
  function handleFilterChange(e) {
    const value = e.target.value;
    setFilter(value);

    const params = new URLSearchParams(search);
    const query = new URLSearchParams(search);
    const urlCategorySlug = query.get("categorySlug") || "";

    if (urlCategorySlug) params.set("categorySlug", urlCategorySlug);

    const cfg = FILTERS[value];

    // price_min
    if (cfg.price_min !== null) params.set("price_min", cfg.price_min);
    else params.delete("price_min");

    // price_max
    if (cfg.price_max !== null) params.set("price_max", cfg.price_max);
    else params.delete("price_max");

    const qs = params.toString() ? `?${params.toString()}` : "";
    navigate(`${pathname}${qs}`, { replace: false });
  }

  // add to cart handler

  function handleAddToCart(product) {
    if (isItemInCart(product.id)) {
      toast.info(`${product.title} is already in your cart!`, {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      return;
    }

    addToCart(product);

    toast.success(`${product.title} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  }
  // ---------------------------------------------------
  // LOADING UI
  // ---------------------------------------------------
  if (loading)
    return (
      <div className="carousel-loading" role="status">
        <ClipLoader size={48} />
        <span className="visually-hidden">Loading products...</span>
      </div>
    );

  // ---------------------------------------------------
  // EMPTY
  // ---------------------------------------------------
  if (!categoryProduct.length)
    return (
      <>
        <Header />
        <div className="text-center my-5">
          <h2>No products found in this category.</h2>
        </div>
        <Footer />
      </>
    );

  // ---------------------------------------------------
  // MAIN UI
  // ---------------------------------------------------
  return (
    <>
      <Header />

      <div className="pandants-cards-container m-4" style={{ width: "96%" }}>
        {/* Filter + Sort */}
        <div className="d-flex align-items-center justify-content-between mb-3 gap-3">
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label htmlFor="filterSelect" style={{ fontSize: 14 }}>
              Filter:
            </label>
            <select
              id="filterSelect"
              value={filter}
              onChange={handleFilterChange}
              style={{ padding: "6px 8px", borderRadius: 6 }}
            >
              <option value="all">All prices</option>
              <option value="under100">Under ₹100</option>
              <option value="above100">₹100 & above</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label htmlFor="sortSelect" style={{ fontSize: 14 }}>
              Sort:
            </label>
            <select
              id="sortSelect"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{ padding: "6px 8px", borderRadius: 6 }}
            >
              <option value="default">Default</option>
              <option value="az">Name A → Z</option>
              <option value="za">Name Z → A</option>
            </select>
          </div>

          <div style={{ fontSize: 14 }}>
            Showing <strong>{visibleProducts.length}</strong> of{" "}
            {categoryProduct.length}
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="row g-4">
          {visibleProducts.map((item) => {
            const imageSrc = Array.isArray(item.images)
              ? item.images[0]
              : item.images;
            const itemAlreadyInCart = isItemInCart(item.id);
            const isInWishlist = isItemInWishlist(item.id);
            function handleToggleWishlist() {
              if (isInWishlist) {
                removeFromWishlist(item.id);
              } else {
                addToWishlist(item);
              }
            }
            return (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                <div className="card h-100 border-0">
                  <div className="productImage-productRating-container position-relative mb-3">
                    <Link to={`/productDetails/${item.id}`}>
                      <img
                        src={imageSrc}
                        alt={item.title}
                        className="card-img-top w-100"
                      />
                    </Link>
                    {/* heart icon wishlist */}
                    <button
                      className="heart position-absolute"
                      style={{
                        // top: "8px",
                        // right: "8px",
                        cursor: "pointer",
                        zIndex: 10,
                      }}
                      onClick={handleToggleWishlist}
                    >
                      {isInWishlist ? (
                        <HeartFilled size={30} />
                      ) : (
                        <HeartOutline size={30} />
                      )}
                    </button>
                  </div>

                  <div className="cost-cardbody">
                    <Link
                      to={`/product/${item.id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                      state={{
                        name: item.title,
                        price: item.price,
                      }}
                    >
                      <div className="currentPrice">₹{item.price}</div>
                      <div className="productName-container">
                        <span
                          className="productName text-secondary description"
                          style={{
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.title}
                        </span>
                      </div>
                    </Link>
                    {itemAlreadyInCart ? (
                      <button
                        className="w-100 btn btncart mt-2 d-flex align-items-center justify-content-center"
                        onClick={() => navigate("/cart")}
                      >
                        <strong>Go to Cart</strong>
                      </button>
                    ) : (
                      <button
                        className="w-100 btn btncart mt-2 d-flex align-items-center justify-content-center"
                        onClick={() => handleAddToCart(item)}
                        style={{
                          background:
                            "linear-gradient(92.32deg,#ffb9c7 12.41%,#ffe5ea 99.21%)",
                        }}
                      >
                        <strong>Add to Cart</strong>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default CategoryProductsPage;
