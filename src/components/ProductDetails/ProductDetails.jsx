import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
// import allProducts from "../../categoriesData";
import "./ProductDetails.css";
import Header from "../Header/Header";
import OffersAccordion from "../OffersAccordian/OffersAccordian";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { addToCart } from "../../utils/CartUtils";

// return product policy images
import easyReturn from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/return_product_policy-images/30-days-return.png";
import lifetimePainting from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/return_product_policy-images/plating.png";
import warrenty from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/return_product_policy-images/warranty.png";
import fineSilver from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/return_product_policy-images/925.png";
import axios from "axios";

import ClipLoader from "react-spinners/ClipLoader";
import { useCart } from "../../context/CartContext";
function ProductDetails() {
  const { productID } = useParams(); // matches the route param name
  const navigate = useNavigate();
  const [productDetail, setProductDetail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mainImage, setMainImage] = useState(null);
  const [error, setError] = useState(null);
  // const [ isAdding, setIsAdding ] = useState(false);
  const { isItemInCart, addToCart } = useCart();

  useEffect(() => {
    if (!productID) return;

    const PRODUCT_DETAILS_API_URL = `https://api.escuelajs.co/api/v1/products/${productID}`;

    // product details API_CALL
    async function fetchProductDetails() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(PRODUCT_DETAILS_API_URL);
        console.log(response.data);
        setProductDetail(response.data);
        // first image as thumbnail
        const first =
          Array.isArray(response?.data?.images) && response.data.images.length
            ? response.data.images[0]
            : null;
        setMainImage(first);
      } catch (err) {
        console.error(err);
        setError("Failed to load product");
      } finally {
        setIsLoading(false);
      }
    }

    fetchProductDetails();
  }, [productID]);

  if (isLoading)
    return (
      <div
        className="carousel-loading"
        role="status"
        aria-busy="true"
        aria-live="polite"
      >
        <ClipLoader size={48} />
        <span className="visually-hidden">Loading Product details</span>
      </div>
    );
  console.log(productDetail);
  if (error) return <div>{error}</div>;
  if (!productDetail) return <div>No product</div>;

  const productName = productDetail.title;
  const currentPrice = productDetail.price;
  const images = Array.isArray(productDetail.images)
    ? productDetail.images
    : [];

  function handleAddToCart() {
    if (!productDetail) return;
    try {
      addToCart(productDetail);
      toast.success(`${productDetail.title} added to cart!`, {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
    } catch (err) {
      console.error(err);
      toast.success("Could not add to cart");
    }
  }

  const itemAlreadyInCart = productDetail
    ? isItemInCart(productDetail.id)
    : false;
  return (
    <>
      <Header />
      <div className="product-container">
        <div className="container">
          <div className="row pt-5 pb-2">
            {/* LEFT: Images */}
            <div className="col-md-6 left-product-image-container text-center bg-white ">
              <img
                src={mainImage || images[0] || ""}
                alt={productName}
                className="main-product-img img-fluid mb-3"
              />

              <div className="thumbnail-container d-flex justify-content-center gap-2">
                {images.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    className={`thumbnail-btn ${
                      mainImage === src ? "active" : ""
                    }`}
                    onClick={() => setMainImage(src)}
                    aria-label={`Show image ${idx + 1}`}
                  >
                    <img
                      src={src}
                      alt={`${productName} thumbnail ${idx + 1}`}
                      className="thumbnail-img"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: Details */}
            <div className="col-md-6 px-5 right-product-detail-container">
              <div className="price-row d-flex justify-content-between">
                <div className="price-row-col">
                  <h3 className="fw-medium">₹{currentPrice ?? "—"}</h3>
                </div>

                <div
                  className="wishlist-share-row-col d-flex align-items-center"
                  style={{ gap: "0.75rem" }}
                >
                  {/* heart icon (left as-is) */}
                </div>
              </div>

              <p className="text-secondary small" style={{ fontSize: "10px" }}>
                MRP incl. of all taxes
              </p>
              <p className="mt-3 fs-6 mb-2">{productName}</p>
              {/* <p className="fs-5 mb-4">Made With Pure 925 Silver</p> */}

              <div className="delivery-section my-3">
                <h6 className="fw-medium">Estimated Delivery Time</h6>
                <div className="d-flex gap-2 mt-2">
                  <div className="pin-wrapper">
                    <input
                      type="text"
                      className="pin-input"
                      placeholder="Enter 8 digit pincode"
                    />
                    <button className="pin-check-btn">Check</button>
                  </div>
                </div>
              </div>

              <ul className="feature-list list-unstyled small mt-3 d-flex flex-wrap">
                <li className="d-flex align-items-center col-6 gap-2">
                  <img src={easyReturn} alt="easy 30 days return" />
                  <span className="return-days"> Easy 30 Day Return </span>
                </li>
                <li className="d-flex align-items-center col-6 gap-2">
                  <img src={lifetimePainting} alt="lifetime plating" />
                  <span className="lifetime-panting">Lifetime Plating</span>
                </li>
                <li className="d-flex align-items-center col-6 gap-2">
                  <img src={warrenty} alt="month warrenty" />
                  <span className="moth-warrenty"> 6-Month Warrenty</span>
                </li>
                <li className="d-flex align-items-center col-6 gap-2">
                  <img src={fineSilver} alt="fine-925-silver" />
                  <span className="fine-925-silver">Fine 925 Silver</span>
                </li>
              </ul>

              <div className="gift-section mt-3">
                <input
                  type="checkbox"
                  id="giftWrap"
                  className="pink-checkbox"
                />
                <label htmlFor="giftWrap" className="ms-2">
                  Is this{" "}
                  <span style={{ color: "#E9718B", fontWeight: "bold" }}>
                    Gift?
                  </span>{" "}
                  🎁 Wrap it for just ₹50
                </label>
              </div>

              <div className="btn-group mt-4 d-flex gap-3">
                <button className="btn product_buyNow-btn rounded-3">
                  Buy Now
                </button>
                {/* <button
                  className="btn product_AddToCart-btn rounded-3"
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  aria-disabled={isAdding}
                >
                  {isAdding ? "Adding..." : "Add to Cart"}
                </button> */}

                {itemAlreadyInCart ? (
                  <button
                    className="btn product_AddToCart-btn rounded-3"
                    style={{ backgroundColor: "#007bff", color: "#fff" }}
                    onClick={() => navigate("/cart")}
                  >
                    Go to Cart
                  </button>
                ) : (
                  <button
                    className="btn product_AddToCart-btn rounded-3"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </button>
                )}
              </div>

              <OffersAccordion />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductDetails;
