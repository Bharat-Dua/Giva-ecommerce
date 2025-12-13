// global css
import "./App.css";

// routing
import { Route, Routes } from "react-router-dom";

// components & pages
import Home from "./pages/Home";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import CategoryProductsPage from "./components/CategoryProductsPage/CategoryProductsPage";
import AllProducts from "./components/AllProducts/AllProducts";
import ProductsDetails from "./components/ProductDetails/ProductDetails";
import UserLogin from "./components/UserLogin/UserLogin";

import { ToastContainer } from "react-toastify";

// context providers
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishListContext";

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <div className="app">
          <ToastContainer />

          <Routes>
            {/* main routes */}
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<AllProducts />} />
            <Route path="/allProducts" element={<AllProducts />} />

            {/* user/account */}
            <Route path="/account" element={<Account />} />
            <Route path="/login" element={<UserLogin />} />

            {/* wishlist & cart */}
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />

            {/* category & product */}
            <Route path="/products" element={<CategoryProductsPage />} />
            <Route
              path="/productDetails/:productID"
              element={<ProductsDetails />}
            />

            {/* checkout */}
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}

export default App;
