import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";

import About from "./pages/About";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";
import SingleProductPage from "./pages/SingleProductPage";
function App() {
  return (
    <div
      className="app-shell"
      id="top"
    >
      <Navbar />
      <main className="app-body">
        <Routes>
          <Route
            path="/products"
            element={<Products />}
          />
          <Route
            path="/products/:id"
            element={<SingleProductPage />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="/cart"
            element={<Cart />}
          />
          <Route
            path="/favorites"
            element={<Favorites />}
          />
          <Route
            path="/checkout"
            element={<Checkout />}
          />
        </Routes>
        <Products />
      </main>
      <Footer />
    </div>
  );
}

export default App;
