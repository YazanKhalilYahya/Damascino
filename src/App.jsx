import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Products from "./pages/Products";
import SingleProductPage from "./pages/SingleProductPage";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";
import { Routes, Route, Navigate } from "react-router-dom";
import { ShopContext } from "./context/ShopContext";

function App() {
  const url = "https://fakestoreapi.com/products";
  return (
    <ShopContext value={{ url }}>
      <div
        className="app-shell"
        id="top"
      >
        <Navbar />
        <main className="app-body">
          <Routes>
            <Route
              path="/"
              element={
                <Navigate
                  to="/products"
                  replace
                />
              }
            />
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
            <Route
              path="*"
              element={
                <Navigate
                  to="/products"
                  replace
                />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </ShopContext>
  );
}

export default App;
