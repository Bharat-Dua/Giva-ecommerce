import React from "react";
import "./ShopByOccasion.css";

// images
import ShopByOccasionImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Shop_by_occasion-images/imgi_161_Oc_1.webp";
import anniverseryGiftImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Shop_by_occasion-images/imgi_162_Oc_2.webp";
import mostGiftedImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Shop_by_occasion-images/imgi_163_Oc_3.webp";
import birthdayGiftsImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Shop_by_occasion-images/imgi_164_Oc_4.webp";

function ShopByOccasion() {
  return (
    <div className="container my-3">
      <div className="row justify-content-center image-row">
        <div className="col-4 p-0">
          <img
            src={ShopByOccasionImage}
            alt="Shop By Occasion"
            className="img-fluid occasion-image"
          />
        </div>
        <div className="col-2 p-0">
          <img
            src={anniverseryGiftImage}
            alt="Anniversary Gift"
            className="img-fluid occasion-image"
          />
        </div>
        <div className="col-2 p-0">
          <img
            src={mostGiftedImage}
            alt="Most Gifted"
            className="img-fluid occasion-image"
          />
        </div>
        <div className="col-2 p-0">
          <img
            src={birthdayGiftsImage}
            alt="Birthday Gift"
            className="img-fluid occasion-image"
          />
        </div>
      </div>
    </div>
  );
}

export default ShopByOccasion;
