import { use, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { MdFavorite, MdArrowBack } from "react-icons/md";
import "../App.css";
import { ShopContext } from "../context/ShopContext";

function SingleProductPage() {
  const { url } = use(ShopContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(false);
        const resp = await fetch(`${url}/${id}`);
        if (!resp.ok) {
          throw new Error("Product not found");
        }
        const data = await resp.json();
        setProduct(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    let cart = [];
    try {
      const saved = localStorage.getItem("cart");
      const parsed = saved ? JSON.parse(saved) : [];
      cart = Array.isArray(parsed) ? parsed : [];
    } catch {
      cart = [];
    }

    const exists = cart.find((item) => item.id === product.id);
    const updated = exists
      ? cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + quantity }
            : item,
        )
      : [
          ...cart,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity,
          },
        ];

    localStorage.setItem("cart", JSON.stringify(updated));
    setFeedback("Added to cart.");
  };

  const addToFavorites = () => {
    if (!product) return;

    let favs = [];
    try {
      const saved = localStorage.getItem("favorites");
      const parsed = saved ? JSON.parse(saved) : [];
      favs = Array.isArray(parsed) ? parsed : [];
    } catch {
      favs = [];
    }

    const exists = favs.some((item) => item.id === product.id);
    if (!exists) {
      const updated = [
        ...favs,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
        },
      ];
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
    setFeedback("Saved to favorites.");
  };

  return (
    <section className="single-product-page">
      <button
        type="button"
        className="back-btn"
        onClick={() => navigate("/products")}
      >
        <MdArrowBack /> Back to Products
      </button>

      {loading && <p className="product-status">Loading product...</p>}

      {error && (
        <div className="product-status">
          <p>Could not load this product.</p>
          <button
            type="button"
            className="single-btn-primary"
            onClick={() => navigate("/products")}
          >
            Return to Catalog
          </button>
        </div>
      )}

      {!loading && !error && product && (
        <div className="single-product-card">
          <div className="single-product-img-box">
            <img
              src={product.image}
              alt={product.title}
            />
          </div>

          <div className="single-product-details">
            <p className="single-product-category">{product.category}</p>
            <h1>{product.title}</h1>
            <p className="single-product-price">
              ${Number(product.price).toFixed(2)}
            </p>

            {product.rating && (
              <p className="single-product-rating">
                Rating: {product.rating.rate} / 5 ({product.rating.count}{" "}
                reviews)
              </p>
            )}

            <p className="single-product-desc">{product.description}</p>

            <div className="single-qty-row">
              <label htmlFor="qty-select">Quantity</label>
              <select
                id="qty-select"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option
                    key={num}
                    value={num}
                  >
                    {num}
                  </option>
                ))}
              </select>
            </div>

            {feedback && (
              <div
                className="single-feedback"
                role="status"
              >
                {feedback}
              </div>
            )}

            <div className="single-actions">
              <button
                type="button"
                className="single-btn-primary"
                onClick={addToCart}
              >
                <FaShoppingCart /> Add to Cart
              </button>
              <button
                type="button"
                className="single-btn-secondary"
                onClick={addToFavorites}
              >
                <MdFavorite /> Add to Favorites
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default SingleProductPage;
