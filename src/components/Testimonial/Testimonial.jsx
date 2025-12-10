import React from "react";
import "./Testimonial.css";

// images
import card1Image from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Testimonial-Images/imgi_184_R0688_5-min.jpg";
import card2Image from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Testimonial-Images/imgi_185_PD096_5-min_9c05bf40-261f-4b5b-866d-9f70ee7d2e01.jpg";
import card3Image from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Testimonial-Images/imgi_186_ER053_5-min_1259500a-8a3d-4baa-aed9-b7c1797b31a5.jpg";

const TestimonialCardsData = [
  {
    heading: "Virda",
    description:
      "A big shout out to you guys for improving my hubby’s gifting tastes. Completely in love with my ring!",
    src: card1Image,
  },
  {
    heading: "Harshika",
    description:
      "Never thought buying jewellery would be this easy, thanks for helping make my mom’s birthday special.",
    src: card2Image,
  },
  {
    heading: "Priya",
    description:
      "Gifted these earrings to my sister on her wedding and she loved them! I am obsessed with buying gifts from GIVA.",
    src: card3Image,
  },
];

function Testimonial() {
  return (
    <div className="m-5 py-5">
      <h3 className="testimonial-heading text-center mb-4">Customer Stories</h3>
      <div className="row justify-content-center g-4">
        {TestimonialCardsData.map((card, index) => (
          <div className="col-md-4 d-flex position-relative" key={index}>
            <div className="testimonial-card p-4 text-center w-100 px-3 py-4">
              <h3>{card.heading}</h3>
              <p className="mb-5">{card.description}</p>
              <img
                src={card.src}
                alt={card.heading}
                className="testimonial-img position-absolute"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Testimonial;
