import React from "react";
import "./ShopByRecipient.css";

// Optional: Import images or use URLs
import shopByRecipientForMenImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Shop_by_recipient_images/imgi_65_Him_6.webp";
import shopByRecipientForWomenImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Shop_by_recipient_images/imgi_67_Her-1_2b1b65ea-b034-4a95-8965-2e6075858f8a.webp";

function ShopByRecipient() {
  return (
    <div className="py-4">
      {/* heading */}
      <h2 className="text-center mb-4">Shop by Recipient</h2>
      {/* images row */}
      <div className="row">
        <div className="col-md-6  p-0">
          <img
            src={shopByRecipientForMenImage}
            alt="shop By Recipient For menImage"
            className="img-fluid"
          />
        </div>
        <div className="col-md-6 p-0">
          <img
            src={shopByRecipientForWomenImage}
            alt="shop By Recipient For WomenImage"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
}

export default ShopByRecipient;
