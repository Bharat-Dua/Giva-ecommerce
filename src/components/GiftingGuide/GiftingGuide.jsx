import React from "react";
import "./GiftingGuide.css";

// Images
import wife from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GiftingGuideImages/imgi_121_Wif.webp";
import husband from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GiftingGuideImages/imgi_123_Hub.webp";
import mother from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GiftingGuideImages/imgi_125_Ma.webp";
import sister from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GiftingGuideImages/imgi_127_Sis_1.webp";
import brother from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GiftingGuideImages/imgi_129_Bro.webp";
import friends from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GiftingGuideImages/imgi_131_Dost.webp";

function GiftingGuide() {
  return (
    <div className="container">
      <h2 className="text-center mb-4">Gifting Guide</h2>

      <div className="gifting-row d-flex gap-3 mb-3">
        {[wife, husband, mother].map((img, index) => (
          <div className="gifting-card" key={index}>
            <img
              src={img}
              alt={`Gift ${index + 1}`}
              className="img-fluid rounded"
            />
          </div>
        ))}
      </div>

      <div className="gifting-row d-flex gap-3">
        {[sister, brother, friends].map((img, index) => (
          <div className="gifting-card" key={index}>
            <img
              src={img}
              alt={`Gift ${index + 4}`}
              className="img-fluid rounded"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GiftingGuide;
