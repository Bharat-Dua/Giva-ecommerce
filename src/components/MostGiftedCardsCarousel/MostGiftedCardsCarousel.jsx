import React, { useEffect, useState } from "react";
import "./MostGiftedCardsCarousel.css";

// cardsData

const mostlyLikedcardsData = [
  {
    ProductID: 1,
    ProductName: "Silver Classic Solitaire Ring",
    currentPrice: 3199,
    oldPrice: 5199,
    productImage:
      "https://www.giva.co/cdn/shop/files/R042_1.jpg?v=1712926930&width=360",
    productRating: 4.9,
    ratingCount: 294,
  },
  {
    ProductID: 2,
    ProductName: "Anushka Sharma Silver Queens Necklace",
    currentPrice: 2199,
    oldPrice: 3199,
    productImage:
      "https://www.giva.co/cdn/shop/files/PD058_1.jpg?v=1711630059&width=360",
    productRating: 4.9,
    ratingCount: 253,
  },
  {
    ProductID: 3,
    ProductName: "Silver Love Like A Butterfly Studs",
    currentPrice: 1299,
    oldPrice: 1799,
    productImage:
      "https://www.giva.co/cdn/shop/files/ER0621_1_26b9940f-9fd2-44c7-9943-a3437c413ff6.jpg?v=1759233410&width=360",
    productRating: 4.8,
    ratingCount: 409,
  },
  {
    ProductID: 4,
    ProductName: "Silver Drizzle Drop Pendant with Box Chain",
    currentPrice: 2399,
    oldPrice: 3599,
    productImage:
      "https://www.giva.co/cdn/shop/files/PD0179_1.jpg?v=1711632098&width=360",
    productRating: 4.9,
    ratingCount: 250,
  },
  {
    ProductID: 5,
    ProductName: "Rose Gold Princess Earrings",
    currentPrice: 2199,
    oldPrice: 3399,
    productImage:
      "https://www.giva.co/cdn/shop/files/ER053_1.jpg?v=1711627127&width=360",
    productRating: 4.8,
    ratingCount: 289,
  },
  {
    ProductID: 6,
    ProductName: "Anushka Sharma Rose Gold Supple Bracelet",
    currentPrice: 5499,
    oldPrice: 9199,
    productImage:
      "https://www.giva.co/cdn/shop/files/BR044_1_1a105106-d1f1-4f52-ad9b-af966e565d87.jpg?v=1706874592&width=360",
    productRating: 4.9,
    ratingCount: 200,
  },
  {
    ProductID: 7,
    ProductName: "Silver Zircon Love Island Ring",
    currentPrice: 1399,
    oldPrice: 1799,
    productImage:
      "https://www.giva.co/cdn/shop/files/R0645_1_9f048bb9-aaa6-4b79-8a88-55018d5325b4.jpg?v=1712924355&width=360",
    productRating: 4.8,
    ratingCount: 191,
  },

  {
    ProductID: 8,
    ProductName: "Rose Gold Made for Each Other Stud Earrings",
    currentPrice: 1499,
    oldPrice: 1999,
    productImage:
      "https://www.giva.co/cdn/shop/files/ER0639_1.jpg?v=1754893832&width=360",
    productRating: 4.8,
    ratingCount: 230,
  },
  {
    ProductID: 9,
    ProductName: "Anushka Sharma Silver Minimal Couple Rings",
    currentPrice: 2999,
    oldPrice: 4599,
    productImage:
      " https://www.giva.co/cdn/shop/files/R063_1.jpg?v=1711627285&width=360",
    productRating: 4.9,
    ratingCount: 161,
  },
  {
    ProductID: 11,
    ProductName: "Golden Eternity Ring",
    currentPrice: 1399,
    oldPrice: 1999,
    productImage:
      "https://www.giva.co/cdn/shop/files/R0160_3.jpg?v=1742392486&width=360",
    productRating: 4.7,
    ratingCount: 196,
  },
  {
    ProductID: 12,
    ProductName: "Stay Golden Necklace",
    currentPrice: 2099,
    oldPrice: 3199,
    productImage:
      "https://www.giva.co/cdn/shop/files/PD0479_1.jpg?v=1711627761&width=360",
    productRating: 4.7,
    ratingCount: 196,
  },
  {
    ProductID: 13,
    ProductName: "Anushka Sharma Silver Valentine Pendant",
    currentPrice: 3099,
    oldPrice: 4799,
    productImage:
      "https://www.giva.co/cdn/shop/files/PD088_1.jpg?v=1711627828&width=360",
    productRating: 4.9,
    ratingCount: 180,
  },
];

function MostGiftedCardsCarousel() {
  // const { id } = useParams(); // Get category ID from URL
  const [productData, setProductData] = useState([]);

  useEffect(() => {
    setProductData(mostlyLikedcardsData);
  }, []);
  return (
    <div>
      <h3 className="text-center mostLikedHeading">Most Gifted</h3>
      <div
        className="carousel-container mt-3 mb-5"
        style={{ maxWidth: "96%", margin: "auto" }}
      >
        <div className="d-flex p-2 overflow-x-auto gap-3">
          {mostlyLikedcardsData.map((item, index) => (
            <div
              key={item.ProductID || index}
              className="card"
              style={{ width: "284px", flex: "0 0 auto", border: "none" }}
            >
              <div className="productImage-productRating-container position-relative mb-3">
                <img
                  className="card-img-top w-100"
                  src={item.productImage}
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
          ))}
        </div>
      </div>
    </div>
  );
}

export default MostGiftedCardsCarousel;
