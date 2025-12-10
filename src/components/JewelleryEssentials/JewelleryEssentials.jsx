import React from "react";
import "./JewelleryEssentials.css";

// Import your images
import timelessPearls from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/JewelleryEssentialsImages/imgi_95_D.TimelessPearls.webp";
import stackableCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/JewelleryEssentialsImages/imgi_96_D.StackableCollection.webp";
import emergingTrends from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/JewelleryEssentialsImages/D.EmergingTrends.png";

// Create an array of image data
const images = [
  { src: timelessPearls, alt: "Timeless Pearls" },
  { src: stackableCollection, alt: "Stackable Collection" },
  { src: emergingTrends, alt: "Emerging Trends" },
];

function JewelleryEssentials() {
  return (
    <div className="container py-4">
      <div className="d-flex">
        {images.map((image, index) => (
          <div className={index === 2 ? "col-4" : ""} key={index}>
            <div
              className={`image-card w-100 ${
                index === 0 ? "image-card_first-image" : ""
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="img-fluid custom-image"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JewelleryEssentials;
