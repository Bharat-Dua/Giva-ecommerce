import React from "react";
import "./OccasionBanners.css";

// image imports
import poojaHoYahPartyImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/OccasionBannersImages/imgi_98_Pooja_ho_ya_party_1.webp";
import festiveGlow from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/OccasionBannersImages/imgi_99_Festive_Glow.webp";

const banners = [
  {
    src: poojaHoYahPartyImage,
    alt: "Pooja ho ya party",
  },
  {
    src: festiveGlow,
    alt: "Festive Glow",
  },
];

function OccasionBanners() {
  return (
    <div className="container d-flex gap-3 occasion-banner-container">
      {banners.map((banner, index) => (
        <div className="banner-item" key={index}>
          <img src={banner.src} alt={banner.alt} className="banner-image" />
        </div>
      ))}
    </div>
  );
}

export default OccasionBanners;
