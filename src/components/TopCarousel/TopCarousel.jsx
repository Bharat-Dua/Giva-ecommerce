// SlickCarousel.jsx
import React from "react";
import Slider from "react-slick";
// slick carousel css
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// slick carousel custom dots css
import "./TopCarousel.css";

import img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_30_Shakti_Hero_Banner_-_Web.webp";
import img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_32_89_Navratri_Hero_Banner_Web.webp";
import img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_34_Fresh_Drop_Hero_Banner.webp";
import img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_36_17-_Bestsellers_PHero_Web.webp";

const images = [img1, img2, img3, img4];

const SlickCarousel = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div style={{ /* width: "100vw",*/ margin: 0, padding: 0 }}>
      <div className="carousel-wrapper">
        <Slider {...settings}>
          {images.map((src, index) => (
            <div key={index}>
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default SlickCarousel;
