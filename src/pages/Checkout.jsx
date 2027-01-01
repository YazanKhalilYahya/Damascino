import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Checkout = () => {
  const navigate = useNavigate();

  const [cart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "card",
  });

  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0,
  );
  const shipping = subtotal === 0 || subtotal >= 150 ? 0 : 12;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty. Add items before checking out.");
      return;
    }

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim()
    ) {
      setError("Please fill in all required shipping fields.");
      return;
    }

    const generatedOrder = `DSC-${Date.now().toString().slice(-6)}`;
    localStorage.setItem("cart", JSON.stringify([]));
    setOrderNumber(generatedOrder);
  };

  if (orderNumber) {
    return (
      <section className="checkout-page">
        <div className="checkout-success">
          <p className="checkout-eyebrow">Order Confirmed</p>
          <h1>Thank you, {form.fullName}</h1>
          <p>
            Your order reference is <strong>{orderNumber}</strong>. A
            confirmation has been prepared for <strong>{form.email}</strong>.
          </p>
          <button
            type="button"
            className="checkout-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <div className="checkout-empty">
          <p>Your cart is empty.</p>
          <button
            type="button"
            className="checkout-btn"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <h2>Shipping Details</h2>

            {error && (
              <div
                className="checkout-error"
                role="alert"
              >
                {error}
              </div>
            )}

            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Yazan Yahya"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
              />
            </label>

            <label>
              Street Address
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street and house number"
              />
            </label>

            <div className="checkout-row">
              <label>
                City
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                />
              </label>

              <label>
                Postal Code
                <input
                  type="text"
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  placeholder="Postal code"
                />
              </label>
            </div>

            <h2>Payment Method</h2>
            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={form.paymentMethod === "card"}
                  onChange={handleChange}
                />
                Credit / Debit Card
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={form.paymentMethod === "cod"}
                  onChange={handleChange}
                />
                Cash on Delivery
              </label>
            </div>

            <button
              type="submit"
              className="checkout-btn checkout-submit"
            >
              Place Order — ${total.toFixed(2)}
            </button>
          </form>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>
            <ul className="checkout-items">
              {cart.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.title} × {item.quantity || 1}
                  </span>
                  <strong>
                    ${(Number(item.price) * (item.quantity || 1)).toFixed(2)}
                  </strong>
                </li>
              ))}
            </ul>

            <div className="checkout-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="checkout-line">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="checkout-line checkout-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Checkout;
