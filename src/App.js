// global css
import "./App.css";

// routing
import { Route, Routes } from "react-router-dom";

// components
import Home from "./pages/Home";
import Store from "./pages/Store";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import CategoryProductsPage from "./components/CategoryProductsPage/CategoryProductsPage";
// import AllProducts from "./components/AllProducts/AllProducts";
import ProductsDetails from "./components/ProductDetails/ProductDetails";
import UserLogin from "./components/UserLogin/UserLogin";
import { ToastContainer } from "react-toastify";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishListContext";
import Checkout from "./pages/Checkout";
import AllProducts from "./components/AllProducts/AllProducts";
function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <div className="app">
          <ToastContainer />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<AllProducts />} />
            <Route path="/account" element={<Account />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} /> {/* dynamic route */}
            <Route path="/products" element={<CategoryProductsPage />} />
            <Route path="/allProducts" element={<AllProducts />} />
            {/* dynamic product */}
            <Route
              path="/productDetails/:productID"
              element={<ProductsDetails />}
            />
            {/* <Route path="/products" element={<AllProducts />} /> */}
            <Route path="/login" element={<UserLogin />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}

export default App;
