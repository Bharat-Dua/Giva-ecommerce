import React from "react";

// Slick carousel css
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// components
import Header from "../components/Header/Header";
import SlickCarousel from "../components/TopCarousel/TopCarousel";
import CategoryCarousel from "../components/CategoryCarousel/CategoryCarousel";
import KarwaChauth from "../components/KarwaChauth/KarwaChauth";
import PickSomethingSpecial from "../components/PickSomethingSpecial/PickSomethingSpecial";
import LatestCollection from "../components/LatestCollection/LatestCollection";
import GivaCollectionCategoryGIFCarousel from "../components/GivaCollectionCategoryGIFCarousel/GivaCollectionCategoryGIFCarousel";
import OccasionBanners from "../components/OccasionBanners/OccasionBanners";
import JewelleryEssentials from "../components/JewelleryEssentials/JewelleryEssentials";
import SameDayBanner from "../components/SameDayBanner/SameDayBanner";
import ShopByRecipient from "../components/ShopByRecipient/ShopByRecipient";
import MostGiftedCardsCarousel from "../components/MostGiftedCardsCarousel/MostGiftedCardsCarousel";
import DiwaliCollection from "../components/DiwaliCollection/DiwaliCollection";
import GlamGallery from "../components/GlamGallery/GlamGallery";
import MensCollection from "../components/MensCollection/MensCollection";
import LuxuryWithinReach from "../components/LuxuryWithinReach/LuxuryWithinReach";
import GiftingGuide from "../components/GiftingGuide/GiftingGuide";
import ShopByOccasion from "../components/ShopByOccasion/ShopByOccasion";
import Testimonial from "../components/Testimonial/Testimonial";
import AboutGivaHeadingText from "../components/AboutGivaHeadingText/AboutGivaHeadingText";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div className="home">
      <Header />
      <SlickCarousel />
      <CategoryCarousel />
      <KarwaChauth />
      <PickSomethingSpecial />
      <LatestCollection />
      <GivaCollectionCategoryGIFCarousel />
      <OccasionBanners />
      <JewelleryEssentials />
      <SameDayBanner />
      <ShopByRecipient />
      <DiwaliCollection />
      <GlamGallery />
      <MensCollection />
      <LuxuryWithinReach />
      <GiftingGuide />
      <MostGiftedCardsCarousel />
      <ShopByOccasion />
      <Testimonial />
      <AboutGivaHeadingText />
      <Footer />
    </div>
  );
}

export default Home;
