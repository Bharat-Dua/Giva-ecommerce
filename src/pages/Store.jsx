import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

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

        <h4 className="find_giva_store-heading">Find a GIVA Store</h4>
        <input
          type="text"
          className="find_giva_store-input rounded-3"
          placeholder="Enter city/pincode/locality"
          style={{
            background: "white",
            width: "100%",
            maxWidth: "300px",
            padding: "10px 20px",
            fontSize: "14px",
            
          }}
        />
        <button
          className="giva_store_checkBtn"
          style={{
            background: "#e9718b",
            fontSize: "0.9rem",
            padding: ".8rem 2.2rem",
            borderRadius: "5px",
            cursor: "pointer",
            color: "#fff",
            border: "none",
          }}
        >
          Check
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default Store;
