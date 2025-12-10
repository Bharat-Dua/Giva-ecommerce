import React from "react";
import "./PickSomethingSpecial.css";

// images

import MangalSutras from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/pick_something_special_images/imgi_86_D9.webp";
import Rings from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/pick_something_special_images/imgi_87_D5.webp";
import Earrings from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/pick_something_special_images/imgi_88_D6.webp";
import Toe_Rings from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/pick_something_special_images/imgi_89_D7.webp";
import Bracelets from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/pick_something_special_images/imgi_90_D8.jpg";
import Anklets from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/pick_something_special_images/Anklets_4.jpeg";

const images = [MangalSutras, Rings, Earrings, Toe_Rings, Bracelets, Anklets];

function PickSomethingSpecial() {
  return (
    <>
      <div className="container">
        <div className="pickSomethingSpecialContainer d-flex justify-content-center ">
          {images.map((image, index) => (
            <div className="pickSomethingSpecialItem" key={index}>
              <img
                src={image}
                alt={`Special item ${index + 1}`}
                className="pickSomethingSpecialImage"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default PickSomethingSpecial;
