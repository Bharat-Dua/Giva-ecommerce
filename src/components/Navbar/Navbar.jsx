import React from "react";
import "./Navbar.css";

// images
import givaLogo from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_2_logo__3.png";
import pincodeLocation from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_3_edt-location.png";
import searchIcon from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/seach-icon-new.svg";
import headerStoreIcon from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/stores-icon.svg";
import headerAccountIcon from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/account-icon.svg";
import headerwishlistIcon from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/wishlist-icon.svg";
import headerCartIcon from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/cart-icon.svg";
// import NavDropDownList from "./NavDropDownList";

import { useCart } from "../../context/CartContext";
import { useWishList } from "../../context/WishListContext";
import NavIconsItems from "./NavIconsItems";


function Navbar() {
  const { totalCartCount } = useCart();
  const { totalWishlistItemsCount } = useWishList();
  return (
    <>
      <div
        className="d-flex align-items-center flex-column  my-3 text-center"
        style={{ maxWidth: "100%" }}
      >
        {/* logo and icons container */}
        <div className="logo-icons-container d-flex gap-1">
          {/* giva logo */}
          <div className="giva-logo d-flex justify-content-center align-items-center">
            <a href="/">
              <img
                src={givaLogo}
                alt="logo"
                style={{ width: "6rem", height: "auto" }}
              />
            </a>
          </div>
          {/* pincode deliver */}
          <div
            className="pincode d-flex gap-2 p-2 align-items-center me-2"
            style={{
              border: "1px solid #fdcdd5",
              borderRadius: "5px",
              background: "#fffeff",
              fontSize: "1.1rem",
            }}
          >
            {/* location image */}
            <img
              src={pincodeLocation}
              alt="location"
              className="d-flex align-items-center justify-content-center pincode-location-image"
            />
            {/* pincode location text */}
            <div className="pincode-deliver d-flex flex-column ">
              <p className="pincode-deliver-title fw-bold m-0 text-center">
                Where to Deliver?
              </p>
              <p className="pincode-deliver-text m-0">
                Update Delivery Pincode
              </p>
            </div>
          </div>
          {/* search */}
          <div
            className="search-input-field position-relative"
            style={{ width: "40rem" }}
          >
            <input
              type="text"
              name="search-input-field"
              id="search-item"
              className="form-control pe-4"
              placeholder='Search "Pure Gold Jewellery"'
              style={{ width: "100%", height: "100%" }}
            />
            <button
              className="btn btn-link position-absolute top-50 end-0 translate-middle-y"
              style={{
                border: "none",
                padding: "0.25rem 1rem",
                fontSize: "20.5px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src={searchIcon} alt="search" style={{ height: "1em" }} />
            </button>
          </div>
          {/* header icons */}
          <div className="store-account-icons-container d-flex gap-2 ms-3">
            {/* store icon */}
            <NavIconsItems icon={headerStoreIcon} label="stores" to="/store" />

            {/* account icon */}
            <NavIconsItems
              icon={headerAccountIcon}
              label="account"
              to="/account"
            />

            {/* wishlist icon */}
            <NavIconsItems
              icon={headerwishlistIcon}
              label="wishlist"
              to="/wishlist"
              badgeCount={totalWishlistItemsCount}
            />

            {/* cart icon */}
            <NavIconsItems
              icon={headerCartIcon}
              label="cart"
              to="/cart"
              badgeCount={totalCartCount}
            />
          </div>
        </div>

        {/* Navigation links container */}
        {/* <nav className="nav-links-container container"> */}
        {/* <NavDropDownList /> */}
        {/* </nav> */}
      </div>
    </>
  );
}

export default Navbar;
