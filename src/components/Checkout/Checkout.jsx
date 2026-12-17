import { useState } from "react";
import { Link } from "react-router-dom";

import "./Checkout.css";
import Benefits from "../shop/Compare/Benefits/Benefits";

function Checkout({ cartItems }) {
  const [paymentMethod, setPaymentMethod] = useState("bank-primary");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price) => {
    return `$${price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setOrderPlaced(true);
  };

  return (
    <>
      {/* Checkout Banner */}
      <section className="checkout-banner">
        <div className="checkout-banner-content">
          <h1>Checkout</h1>

          <div className="checkout-breadcrumb">
            <Link to="/">Home</Link>
            <span> &gt; </span>
            <span>Checkout</span>
          </div>
        </div>
      </section>

      {/* Checkout Section */}
      <section className="checkout-section container py-5 my-3">

        {cartItems.length === 0 ? (
          <div className="checkout-empty">
            <h2>Your cart is empty!</h2>
            <p>Add some products before proceeding to checkout.</p>

            <Link to="/shop" className="checkout-back-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="row g-5">

              {/* Billing Details */}
              <div className="col-12 col-lg-6">

                <h2 className="billing-title">
                  Billing details
                </h2>

                <div className="row g-4">

                  <div className="col-12 col-sm-6">
                    <label htmlFor="firstName" className="form-label">
                      First Name
                    </label>

                    <input
                      id="firstName"
                      type="text"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12 col-sm-6">
                    <label htmlFor="lastName" className="form-label">
                      Last Name
                    </label>

                    <input
                      id="lastName"
                      type="text"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="company" className="form-label">
                      Company Name (Optional)
                    </label>

                    <input
                      id="company"
                      type="text"
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="country" className="form-label">
                      Country / Region
                    </label>

                    <select
                      id="country"
                      className="form-select checkout-input"
                      defaultValue="India"
                    >
                      <option value="India">India</option>
                      <option value="Sri Lanka">Sri Lanka</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label htmlFor="street" className="form-label">
                      Street address
                    </label>

                    <input
                      id="street"
                      type="text"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="city" className="form-label">
                      Town / City
                    </label>

                    <input
                      id="city"
                      type="text"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="province" className="form-label">
                      State
                    </label>

                    <input
                      id="province"
                      type="text"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="zip" className="form-label">
                      PIN code
                    </label>

                    <input
                      id="zip"
                      type="text"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="phone" className="form-label">
                      Phone
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="email" className="form-label">
                      Email address
                    </label>

                    <input
                      id="email"
                      type="email"
                      required
                      className="form-control checkout-input"
                    />
                  </div>

                  <div className="col-12 pt-2">
                    <input
                      type="text"
                      placeholder="Additional information"
                      className="form-control checkout-input"
                    />
                  </div>

                </div>
              </div>

              {/* Order Summary */}
              <div className="col-12 col-lg-6">

                <div className="checkout-order">

                  <div className="d-flex justify-content-between mb-4">
                    <h3>Product</h3>
                    <h3>Subtotal</h3>
                  </div>

                  {/* Cart Products */}
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between align-items-center mb-3"
                    >
                      <div className="checkout-product-name">
                        <span>{item.title}</span>

                        <span className="checkout-quantity">
                          × {item.quantity}
                        </span>
                      </div>

                      <span>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}

                  <div className="d-flex justify-content-between mb-3">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="d-flex justify-content-between pb-4 border-bottom">
                    <span>Total</span>

                    <span className="checkout-total">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  {/* Payment Methods */}
                  <div className="checkout-payment">

                    <div>
                      <label className="payment-option">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bank-primary"
                          checked={paymentMethod === "bank-primary"}
                          onChange={(e) =>
                            setPaymentMethod(e.target.value)
                          }
                        />

                        <span>Direct Bank Transfer</span>
                      </label>

                      {paymentMethod === "bank-primary" && (
                        <p className="payment-description">
                          Make your payment directly into our bank
                          account. Your order will not be shipped until
                          the funds have cleared in our account.
                        </p>
                      )}
                    </div>

                    <label className="payment-option">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank-alt"
                        checked={paymentMethod === "bank-alt"}
                        onChange={(e) =>
                          setPaymentMethod(e.target.value)
                        }
                      />

                      <span>Direct Bank Transfer</span>
                    </label>

                    <label className="payment-option">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={(e) =>
                          setPaymentMethod(e.target.value)
                        }
                      />

                      <span>Cash On Delivery</span>
                    </label>

                  </div>

                  {/* Privacy */}
                  <p className="checkout-privacy">
                    Your personal data will be used to support your
                    experience throughout this website and to manage
                    your order.
                  </p>

                  {/* Place Order */}
                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn-place-order"
                    >
                      Place order
                    </button>
                  </div>

                  {orderPlaced && (
                    <div className="alert alert-success mt-4 text-center">
                      Order confirmed! Thank you for shopping with
                      Furniro.
                    </div>
                  )}

                </div>
              </div>

            </div>
          </form>
        )}
      </section>

      {/* Benefits */}
      <Benefits/>
    </>
  );
}

export default Checkout;