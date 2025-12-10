import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./CategoryCarousel.css";
import ClipLoader from "react-spinners/ClipLoader";

const API_URL = "https://api.escuelajs.co/api/v1/categories";
const FALLBACK_IMG = "/placeholder.png"; // replace with your local placeholder path

function CategoryCarousel() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCategories() {
    try {
      const { data } = await axios.get(API_URL);
      setCategories(data || []);
    } catch (err) {
      console.error("Error fetching categories", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  // Use fixed slidesToShow (Slick will set widths); NOT variableWidth
  const settings = {
    slidesToShow: 8,
    slidesToScroll: 1,
    infinite: false,
    arrows: true,
    swipe: true,
    draggable: true,
    touchMove: true,
    swipeToSlide: true,
    adaptiveHeight: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 6 } },
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  if (loading)
    return (
      <div
        className="carousel-loading"
        role="status"
        aria-busy="true"
        aria-live="polite"
      >
        <ClipLoader size={48} />
        <span className="visually-hidden">Loading categories…</span>
      </div>
    );

  return (
    <div className="multi-carousel-container">
      <Slider {...settings}>
        {categories.map((item) => {
          // choose product image: prefer item.image, otherwise first item.images[0], otherwise fallback
          const src =
            item.image ||
            (Array.isArray(item.images) &&
              item.images.length &&
              item.images[0]) ||
            item.imageUrl ||
            FALLBACK_IMG;

          return (
            <div key={item.id} className="carousel-slide">
              {/* <Link to={`/products/${item.id}`} className="carousel-link"> */}
              <Link
                to={`/products/?categorySlug=${item.slug}`}
                className="carousel-link"
              >
                <div className="carousel-card">
                  <div className="carousel-image-wrap">
                    <img
                      src={src}
                      alt={item.name ?? item.slug ?? "Category"}
                      className="carousel-img"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>

                  <div className="carousel-meta">
                    <div className="carousel-title" title={item.name}>
                      {item.name}
                    </div>
                  </div>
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
