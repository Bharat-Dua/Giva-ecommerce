import React from "react";
import "./LuxuryWithinReach.css";

// Images
import under999 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Luxury_within_reach-images/imgi_116_999_3.webp";
import under2999 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Luxury_within_reach-images/imgi_117_2999_3.webp";
import under4999 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Luxury_within_reach-images/imgi_118_4999_3.webp";

function LuxuryWithinReach() {
  return (
    <div className="container luxury-within-react-container mb-5">
      {/* Centered Heading */}
      <h2 className="text-center mb-4">Luxury Within Reach</h2>

      {/* Image Row */}
      <div className="row g-3 w-100 px-3">
        <div className="col-md-6">
          <img src={under999} alt="Under ₹999" className="img-fluid rounded" />
        </div>
        <div className="col-md-3">
          <img
            src={under2999}
            alt="Under ₹2999"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-3">
          <img
            src={under4999}
            alt="Under ₹4999"
            className="img-fluid rounded"
          />
        </div>
      </div>
    </div>
  );
}

export default LuxuryWithinReach;
