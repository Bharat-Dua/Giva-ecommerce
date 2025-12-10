// src/components/CategoryCarousel/CategoryCarousel.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";

// slick carousel css
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// custom css
import "./CategoryCarousel.css";

// images
import image1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_15_sdd_delivery_gif.gif";
import image2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_16_Animated_Diwali_Video_Creation-ezgif.com-crop_1_1_-min.gif";
import image3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_17_pink_necklaces_pend_copy.jpg";
import image4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_18_Personaloised_250_x_250-min.png";
import image5 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_19_earrings_pink-min.png";
import image6 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_20_pink_rings_c356f6b3-6547-4e39-9b08-dfdf5ecfc2b0.jpg";
import image7 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_21_pink_br-min.png";
import image8 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_22_anklets_f99dfe60-fc81-457a-ab33-721352c6e672.jpg";
import image9 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_23_sets_pink.webp";
import image10 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_24_Frame_2609057-min.jpg";
import image11 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_25_Mangalsutras_3.jpg";
import image12 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_26_Chains-min.jpg";
import image13 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_27_Nose_pin_250_x_250.jpg";
import image14 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/imgi_29_Perfume_250_x_250-min.png";

//  api url (declared after imports)
const API_URL = "https://api.escuelajs.co/api/v1/categories";

// image array
const images = [
  { src: image1, title: "Fast Delivery" },
  { src: image2, title: "Sale is Live" },
  { src: image3, title: "Pandants" },
  { src: image4, title: "Earrings" },
  { src: image5, title: "Rings" },
  { src: image6, title: "Bracelets" },
  { src: image7, title: "Anklets" },
  { src: image8, title: "Sets" },
  { src: image9, title: "Mens" },
  { src: image10, title: "Mangalsutras" },
  { src: image11, title: "Chains" },
  { src: image12, title: "Personalised" },
  { src: image13, title: "NosePins" },
  { src: image14, title: "Fragrances" },
];

function CategoryCarousel() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCategories() {
    try {
      const response = await axios.get(API_URL);
      console.log(response.data);
      setCategories(response.data);
    } catch (error) {
      console.log("Error while fetching data", error);
    } finally {
      setLoading(false);
    }
  }

  // fetch api data
  useEffect(() => {
    fetchCategories();
  }, []);
  // slides settings
  // const baseSlides = 8;
  // const slidesToShow = Math.min(baseSlides, Math.max(1, categories.length));
  const settings = {
    slidesToShow: 8,
    slidesToScroll: 1,
    swipe: true,
    infinite: false,
    touchMove: true,
    swipeToSlide: true,
    arrows: true,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 6 } },
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-screen text-lg font-semibold">
        Loading categories...
      </div>
    );
  }
  // const categoriesToShow = categories.slice(0, categories.length - 1);

  return (
    <div className="multi-carousel-container">
      <Slider {...settings}>
        {categories.map((item) => {
          const categorySlug = (item.slug || item.name || "")
            .toString()
            .toLowerCase()
            .replace(/['\s]+/g, "-");
          return (
            <div key={item.id} className="carousel-item">
              <Link
                to={`/collection/${categorySlug}`}
                style={{ textDecoration: "none" }}
              >
                <div className="carousel-box">
                  <div className="image-wrapper">
                    <img
                      src={item.image}
                      alt={item.slug}
                      className="carousel-image rounded-3"
                    />
                  </div>
                  <h3 className="carousel-title">{item.name}</h3>
                </div>
              </Link>
            </div>
          );
        })}
      </Slider>
    </div>
  );
}

export default CategoryCarousel;
