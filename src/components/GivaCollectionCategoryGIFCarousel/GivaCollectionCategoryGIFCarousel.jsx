import React from "react";
import "./GivaCollectionCategoryGIFCarouse.css";

//  images

import diwaliCollectionGIF from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_91_diwali1-ezgif.com-optimize_f8cba899-cb03-45b1-852d-ffc0ef8792b3.gif";

import partyCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_92_party-ezgif.com-optimize_1_-min_bf649c14-6941-48e0-94c3-072f7b2b8a3c.gif";
import heerCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_93_Heer2-ezgif.com-video-to-gif-converter_2_-min_1_06d17b35-e15a-482f-982b-5110b4f5f9f5.gif";
import mensCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_94_men-ezgif.com-optimize-min_1_266d13d7-7846-4980-b42f-440c46ffb332.gif";
import divaCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_95_diva2-ezgif.com-optimize_1_-min.gif";
import gemStoreCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_96_gemstone-ezgif.com-optimize-min_1_f511898f-d9a9-4d34-86a5-f43c99748a48.gif";
import silverCollection from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/GivaCollectionCategoryGIFs/imgi_97_diva-ezgif.com-optimize_1_-min_1_db1e1c7f-cd6b-4bd6-b169-21f752760a5b.gif";

const images = [
  diwaliCollectionGIF,
  partyCollection,
  heerCollection,
  mensCollection,
  divaCollection,
  gemStoreCollection,
  silverCollection,
];

function GivaCollectionCategoryGIFCarousel() {
  return (
    <div className="scroll-container">
      {images.map((img, idx) => (
        <div className="scroll-item" key={idx}>
          <img src={img} alt={`Item ${idx + 1}`} />
        </div>
      ))}
    </div>
  );
}

export default GivaCollectionCategoryGIFCarousel;
