import React from 'react'
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import MyWishlist from '../components/MyWishlist/MyWishlist';

function Wishlist() {
  return (
    <div>
      <Header />
      <MyWishlist />
      <Footer />
    </div>
  );
}

export default Wishlist