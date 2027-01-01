import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { use } from "react";
import { ShopContext } from "../context/ShopContext";

const Products = () => {
  const { url } = use(ShopContext);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const categories = [
    "All",
    "Men's Clothing",
    "Women's Clothing",
    "Jewelery",
    "Electronics",
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(false);
        const resp = await fetch(url);
        if (!resp.ok) {
          throw new Error("Failed Fetching Data");
        }
        const data = await resp.json();
        setProducts(data);
      } catch (err) {
        console.log(err.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category.toLowerCase() === selectedCategory.toLowerCase(),
        );

  const addToCart = (product) => {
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

  const addToFavorites = (product) => {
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
  };
  return (
    <section>
      <h1 className="products-section-header">
        Explore the best products on our website and be the next trend
      </h1>

      <section className="category-section">
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category}>
              <button
                className={`cat-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                type="button"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="products-section">
        <h4>Products</h4>

        {loading && <p>Loading products...</p>}
        {error && <p>Failed to load products. Please try again later.</p>}

        {!loading &&
          !error &&
          filteredProducts.map((product) => {
            const { id, title, price, category, image, description } = product;
            return (
              <article
                key={id}
                className="product-card"
              >
                <div
                  className="img-container"
                  onClick={() => navigate(`/products/${id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={image}
                    alt={title}
                    className="product-img"
                  />
                </div>
                <div className="product-details">
                  <h3>
                    {title} - <span>{category}</span>
                  </h3>
                  <p>{description}</p>
                  <span>${price}</span>
                </div>
                <div className="buttons-section">
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    add to cart
                  </button>
                  <button
                    className="add-to-fav-btn"
                    onClick={() => addToFavorites(product)}
                  >
                    add to favorites
                  </button>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
};

export default Products;
