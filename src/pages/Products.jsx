import React, { useState, useEffect } from "react";

const Products = () => {
  const url = "https://fakestoreapi.com/products";
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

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
                <div className="img-container">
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
                  <button className="add-to-cart-btn">add to cart</button>
                  <button className="add-to-fav-btn">add to favorites</button>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
};

export default Products;
