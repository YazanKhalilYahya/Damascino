import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdDeleteOutline } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import "../App.css";

const Favorites = () => {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const removeFavorite = (id) => {
    setFavorites(favorites.filter((item) => item.id !== id));
  };

  const moveToCart = (product) => {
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
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [
          ...cart,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ];

    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <section className="favorites-page">
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <p>No favorite items saved yet.</p>
          <button
            type="button"
            className="fav-btn-primary"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((item) => (
            <article
              className="favorite-card"
              key={item.id}
            >
              <div
                className="favorite-img-wrap"
                onClick={() => navigate(`/products/${item.id}`)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />
              </div>

              <div className="favorite-body">
                <h3>{item.title}</h3>
                <p className="favorite-price">
                  ${Number(item.price).toFixed(2)}
                </p>

                <div className="favorite-actions">
                  <button
                    type="button"
                    className="fav-btn-primary"
                    onClick={() => moveToCart(item)}
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                  <button
                    type="button"
                    className="fav-btn-remove"
                    onClick={() => removeFavorite(item.id)}
                    aria-label={`Remove ${item.title} from favorites`}
                  >
                    <MdDeleteOutline />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Favorites;
