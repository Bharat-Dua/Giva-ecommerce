import React from "react";
import "./MensCollection.css";

// Men’s body part images
import upperBodyPartOfMenImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_105_M_1.webp";
import lowerBodyPartOfMenImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_109_M_5.webp";

// Category images
import rings from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_106_M_2.webp";
import pendants from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_107_M_3.webp";
import earrings from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_108_M_4.webp";
import bracelets from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_110_M_6.webp";
import chains from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_111_M_7.webp";
import sets from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/MensCollectionImages/imgi_112_M_8.webp";

// Arrays
const mensImages = [
  {
    src: upperBodyPartOfMenImage,
    alt: "Upper body part of men",
  },
  {
    src: lowerBodyPartOfMenImage,
    alt: "Lower body part of men",
  },
];

const categoryImages = [
  {
    src: rings,
    alt: "Rings",
  },
  {
    src: pendants,
    alt: "Pendants",
  },
  {
    src: earrings,
    alt: "Earrings",
  },
  {
    src: bracelets,
    alt: "Bracelets",
  },
  {
    src: chains,
    alt: "Chains",
  },
  {
    src: sets,
    alt: "Sets",
  },
];

function MensCollection() {
  return (
    <div className="mens_collection-container m-4 ">
      <div className="row p-0">
        {/* Left: Men's Images */}
        <div className="col-md-6 d-flex flex-column p-0">
          {mensImages.map((image, index) => (
            <div className="men-body-image" key={index}>
              <img src={image.src} alt={image.alt}  />
            </div>
          ))}
        </div>

        {/* Right: Categories */}
        <div className="col-md-6 p-0">
          <div className="row">
            {/* First row of 3 images */}
            {categoryImages.slice(0, 3).map((image, idx) => (
              <div className="col-3 p-0" key={idx} style={{ height: "224px" }}>
                <img src={image.src} alt={image.alt}  />
              </div>
            ))}
          </div>
          <div className="row">
            {/* Second row of 3 images */}
            {categoryImages.slice(3, 6).map((img, idx) => (
              <div
                className="col-3 p-0"
                key={idx + 3}
                style={{ height: "217px" }}
              >
                <img src={img.src} alt={img.alt}  />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MensCollection;
