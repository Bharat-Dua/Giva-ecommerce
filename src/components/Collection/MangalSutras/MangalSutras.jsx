import React from "react";

// category cards data
import allProducts from "../../../categoriesData";

// mangal sutras banner image
import mangalSutrasBannerImage from "../../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/03_Ring_Collection_Web.webp";

// mangal sutras card image
import mangalSutrasCardImage from "../../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Men_s_Jewellery_card-image.webp";

// components
import Header from "../../Header/Header";
import Footer from "../../Footer/Footer";


function MangalSutras() {
  // filter the products
  const mangalSutrasProducts = allProducts.filter(
    (product) => product.categoryName === "Mangalsutras"
  );
  return (
    <>
      <Header />
      <div className="pandants-banner-image">
        <img
          src={mangalSutrasBannerImage}
          alt="sale is live banner"
          style={{ width: "100%" }}
        />
      </div>
      <div className="pandants-cards-container m-4" style={{ width: "96%" }}>
        <div className="row g-4">
          {mangalSutrasProducts.map((item, index) => (
            <div
              key={item.ProductID || index}
              className="col-12 col-sm-6 col-lg-3"
            >
              <div className="card h-100 border-0">
                <div className="productImage-productRating-container position-relative mb-3">
                  <img
                    className="card-img-top w-100"
                    src={mangalSutrasCardImage}
                    alt="Product"
                  />
                  <div className="product-rating-badge position-absolute">
                    {item.productRating} <span className="star">★</span> |{" "}
                    {item.ratingCount}
                  </div>
                  {/* Heart image */}
                  <div className="heart position-absolute">
                    <div
                      className="heart-no-fill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "100%",
                      }}
                    >
                      <svg
                        className="icon icon-cart"
                        aria-hidden="true"
                        focusable="false"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 30 30"
                        fill="none"
                      >
                        <path
                          id="wishlist_icon"
                          d="M24.1494 3.97325C23.5629 3.34767 22.8667 2.85142 22.1003 2.51284C21.334 2.17427 20.5126 2 19.6831 2C18.8535 2 18.0321 2.17427 17.2658 2.51284C16.4994 2.85142 15.8032 3.34767 15.2167 3.97325L13.9997 5.27094L12.7826 3.97325C11.5981 2.71022 9.99152 2.00065 8.31633 2.00065C6.64114 2.00065 5.03455 2.71022 3.85001 3.97325C2.66547 5.23628 2 6.94932 2 8.73552C2 10.5217 2.66547 12.2348 3.85001 13.4978L5.06705 14.7955L13.9997 24.32L22.9323 14.7955L24.1494 13.4978C24.7361 12.8725 25.2015 12.1301 25.519 11.313C25.8366 10.4958 26 9.62001 26 8.73552C26 7.85102 25.8366 6.9752 25.519 6.15807C25.2015 5.34095 24.7361 4.59853 24.1494 3.97325Z"
                          stroke="#E9718B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                    <div className="heart-fill" style={{ display: "none" }}>
                      <svg
                        className="icon icon-cart"
                        aria-hidden="true"
                        focusable="false"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 30 30"
                        fill="#E9718B"
                      >
                        <path
                          id="wishlist_icon"
                          d="M24.1494 3.97325C23.5629 3.34767 22.8667 2.85142 22.1003 2.51284C21.334 2.17427 20.5126 2 19.6831 2C18.8535 2 18.0321 2.17427 17.2658 2.51284C16.4994 2.85142 15.8032 3.34767 15.2167 3.97325L13.9997 5.27094L12.7826 3.97325C11.5981 2.71022 9.99152 2.00065 8.31633 2.00065C6.64114 2.00065 5.03455 2.71022 3.85001 3.97325C2.66547 5.23628 2 6.94932 2 8.73552C2 10.5217 2.66547 12.2348 3.85001 13.4978L5.06705 14.7955L13.9997 24.32L22.9323 14.7955L24.1494 13.4978C24.7361 12.8725 25.2015 12.1301 25.519 11.313C25.8366 10.4958 26 9.62001 26 8.73552C26 7.85102 25.8366 6.9752 25.519 6.15807C25.2015 5.34095 24.7361 4.59853 24.1494 3.97325Z"
                          stroke="#e9718b"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="cost-cardbody">
                  <span className="currentPrice">
                    ₹{item.currentPrice}{" "}
                    <span className="oldPrice">
                      <s>₹{item.oldPrice}</s>
                    </span>
                  </span>
                  <div className="productName-container">
                    <a
                      className="productName text-secondary w-100 description"
                      href="#"
                    >
                      {item.ProductName}
                    </a>
                  </div>
                  <div className="addToCartBtn-container mt-3">
                    <button
                      href="#"
                      className="w-100 btn btncart mt-2 d-flex align-items-center justify-content-center"
                    >
                      <strong>Add to Cart</strong>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default MangalSutras;
