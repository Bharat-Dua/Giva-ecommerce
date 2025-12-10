import React from "react";
import "./SameDay.css";

// same day image
import sameDayImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Same_day_banner/Same_day_banner.webp";

function SameDayBanner() {
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-auto">
          <img
            src={sameDayImage}
            alt="Same Day Delivery Banner"
            className="img-fluid rounded-5"
          />
        </div>
      </div>
    </div>
  );
}

export default SameDayBanner;
