import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./LastestCollection.css";

// images

// card 1 images

import card1Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_38_Shakti.png";
import card1Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_39_PD03050_1_d33f15b9-f623-49fe-94ce-7aa0e941c226.jpg";
import card1Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_40_HA001_1.jpg";
import card1Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_41_R02335_1.jpg";

// card 2 images
import card2Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_42_Fresh_drops_454bb9f1-8014-4508-9c9d-ab24ee7e140b.webp";
import card2Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_43_BR01305_1.jpg";
import card2Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_44_BR01286_1.jpg";
import card2Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_45_PD02937_1.jpg";

// card 3 images

import card3Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_46_Piercing.webp";

import card3Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_47_PER018_1_8883a6e0-ddce-46ff-ba07-eafa6e25c836.jpg";

import card3Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_48_PER054_1_7034e971-d536-4f62-bc66-018d139ad56f.jpg";

import card3Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_49_PER057_1_7b9fbff4-e859-4a97-be82-a17e4fe53c0a.jpg";

// card 4 images

import card4Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_50_Gems_f5cbfc20-2874-4f88-a4f8-5c482b9debf8.webp";

import card4Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_51_R02488_17_1.jpg";

import card4Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_52_ER03231_1.jpg";

import card4Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_53_R02440_1.jpg";

// card 5 images

import card5Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_54_What_Heart_wants_b2e1af9f-c684-43ef-876b-657ac264b894.webp";

import card5Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_55_R01958_1.jpg";

import card5Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_56_ER02193_1_f0145127-2a80-4ab7-bb18-fe374c93264a.jpg";

import card5Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_57_R02163_1_4b303668-236f-44e7-a879-27896202e53e.jpg";

// card 6 images

import card6Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_58_Giva_Boo_48de7d66-1681-47e2-88ed-b447d5a89fa6.webp";

import card6Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_59_KPD014_1.jpg";

import card6Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_60_KER046_1.jpg";

import card6Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_61_KBR028_1.jpg";

// card 7 images

import card7Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_62_Wings_of_wonder.png";

import card7Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_63_WC024_1.jpg";

import card7Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_64_R01684_1.jpg";

import card7Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_65_BR0990_1.jpg";

// card 8 images

import card8Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_66_Sky_High_273d19e8-58ae-431d-adf7-102cb5c09296.webp";

import card8Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_67_R01907_1_d2165047-3335-405f-ba9d-53f4bc3824be.jpg";

import card8Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_68_R01904_1_3c20f767-f480-4417-ad81-54627dfe5af4.jpg";

import card8Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_69_R01891_1.jpg";

// card 9 images

import card9Img1 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_70_Stack_4e75c675-8d47-4cb0-a8df-d287c7c47a31.webp";
import card9Img2 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_71_PD0380_5.jpg";
import card9Img3 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_72_PD0148_1.jpg";
import card9Img4 from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/latestCollectionCarouselImages/imgi_73_A0040_2.jpg";

const cards = [
  {
    id: 1,
    images: [card1Img1, card1Img2, card1Img3, card1Img4],
  },
  {
    id: 2,
    images: [card2Img1, card2Img2, card2Img3, card2Img4],
  },
  {
    id: 3,
    images: [card3Img1, card3Img2, card3Img3, card3Img4],
  },
  {
    id: 4,
    images: [card4Img1, card4Img2, card4Img3, card4Img4],
  },
  {
    id: 5,
    images: [card5Img1, card5Img2, card5Img3, card5Img4],
  },
  {
    id: 6,
    images: [card6Img1, card6Img2, card6Img3, card6Img4],
  },
  {
    id: 7,
    images: [card7Img1, card7Img2, card7Img3, card7Img4],
  },
  {
    id: 8,
    images: [card8Img1, card8Img2, card8Img3, card8Img4],
  },
  {
    id: 9,
    images: [card9Img1, card9Img2, card9Img3, card9Img4],
  },
];

// function LatestCollection() {
//   const settings = {
//     slidesToShow: 4,
//     swipe: true,
//     draggable: true,
//     // autoplay: true,
//     // autoplaySpeed: 3000,
//     slidesToScroll: 1,
//     infinite: true,
//     arrows: false,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: { slidesToShow: 3 },
//       },
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 2 },
//       },
//       {
//         breakpoint: 480,
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   };

//   return (
//     <>
//       <div className="latest-collection-container">
//         <h3 className="latest-collection-heading">Latest Collections</h3>
//         <div className="latest-collection-cards-carousel-container">
//           <Slider {...settings}>
//             {cards.map((card) => (
//               <>
//                 <div className="ps-3 pe-3">
//                   <div key={card.id} className="latest-collection-card">
//                     {/* main image */}
//                     <div className="card-image">
//                       <img
//                         src={card.images[0]}
//                         alt={`Main image for card ${card.id}`}
//                         loading="lazy"
//                       />
//                     </div>
//                     {/* sub child image container */}
//                     <div className="latest-collection-subCard-images-container">
//                       {card.images.slice(1).map((img, index) => (
//                         <div
//                           key={index}
//                           className="latest-collection-subCard-image"
//                         >
//                           <img
//                             src={img}
//                             alt={`Sub image ${index + 1} for card ${card.id}`}
//                             loading="lazy"
//                           />
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </>
//             ))}
//           </Slider>
//         </div>
//       </div>
//     </>
//   );
// }

// export default LatestCollection;

function LatestCollection() {
  return (
    <div className="latest-collection-container">
      <h3 className="latest-collection-heading">Latest Collections</h3>
      <div className="latest-collection-cards gap-4 ms-4 overflow-x-scroll pb-5">
        {cards.map((card) => (
          <div key={card.id} className="latest-collection-card col-5 rounded-5">
            {/* Main image */}
            <div className="main-image">
              <img
                src={card.images[0]}
                alt={`Main image for card ${card.id}`}
                loading="lazy"
              />
            </div>

            {/* Sub-images */}
            <div className="sub-images justify-content-center">
              {card.images.slice(1).map((img, index) => (
                <div key={index} className="sub-image w-25">
                  <img
                    src={img}
                    alt={`Sub image ${index + 1} for card ${card.id}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LatestCollection;
