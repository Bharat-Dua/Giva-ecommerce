import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { Link } from "react-router-dom";
// giva store image
import givaStoreImage from "../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Giva-store-locator-banner-desk_3c015408-150c-4916-891e-acc6b197bdcd.jpg";

function Store() {
  return (
    <div>
      <Header />
      <div
        className="giva-store-locationInput-container overflow-hidden d-flex flex-column gap-5 align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${givaStoreImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "400px",
        }}
      >
        <Link to="/allProducts" style={{ textDecoration: "none" }} />
      </div>
      <Footer />
    </div>
  );
}

export default Store;
