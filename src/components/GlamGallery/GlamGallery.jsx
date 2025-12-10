import React from "react";
import "./GlamGallery.css";

// images

import everydayWear from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GlamGalleryImages/imgi_93_1_16_317a7922-6e8c-43f3-a106-4cebb0761a41.webp";
import traditional from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GlamGalleryImages/imgi_95_2_13_1.webp";
import partyWear from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GlamGalleryImages/imgi_97_3_7.webp";
import giftCards from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GlamGalleryImages/imgi_99_5_7.webp";
import minimalSticks from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GlamGalleryImages/imgi_101_7_3.webp";
import twinning from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GlamGalleryImages/imgi_103_6_8.webp";

function GlamGallery() {
  return (
    <div className="container my-3">
      <div className="glam-gallery-heading text-center mb-3">
        <h3>Glam Gallery</h3>
      </div>

      <div className="masonry-gallery">
        <div className="gallery-item">
          <img src={everydayWear} alt="everyday wear" />
        </div>
        <div className="gallery-item">
          <img src={traditional} alt="traditional" />
        </div>
        <div className="gallery-item">
          <img src={partyWear} alt="partywear" />
        </div>
        <div className="gallery-item">
          <img src={giftCards} alt="giftcards" />
        </div>
        <div className="gallery-item">
          <img src={minimalSticks} alt="minimalsticks" />
        </div>
        <div className="gallery-item">
          <img src={twinning} alt="twinning" />
        </div>
      </div>
    </div>
  );
}

export default GlamGallery;
