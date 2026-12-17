import { Link } from "react-router-dom";
import "./Cart.css";
import Benefits from "../shop/Compare/Benefits/Benefits";

function Cart({ cartItems, updateQuantity, removeFromCart }) {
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

  return (
    <>
      {/* Cart Banner */}
      <section className="cart-banner">
        <div className="cart-banner-content">
          <h1>Cart</h1>

          <div className="cart-breadcrumb">
            <Link to="/">Home</Link>
            <span> &gt; </span>
            <span>Cart</span>
          </div>
        </div>
      </section>

      {/* Cart Section */}
      <section className="cart-section">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <span className="material-symbols-outlined">
                shopping_cart
              </span>

              <h2>Your cart is empty</h2>

              <p>
                You haven't added any products to your cart yet.
              </p>

              <Link to="/shop" className="cart-shop-btn">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="row g-5">

              {/* Cart Products */}
              <div className="col-lg-8">
                <div className="table-responsive">
                  <table className="table cart-table">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th></th>
                      </tr>
                    </thead>

                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          {/* Product */}
                          <td>
                            <div className="cart-product">
                              <img
                                src={
                                  item.thumbnail ||
                                  item.images?.[0]
                                }
                                alt={item.title}
                              />

                              <span>{item.title}</span>
                            </div>
                          </td>

                          {/* Price */}
                          <td>
                            {formatPrice(item.price)}
                          </td>

                          {/* Quantity */}
                          <td>
                            <div className="cart-quantity">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.quantity - 1
                                  )
                                }
                                disabled={item.quantity <= 1}
                              >
                                -
                              </button>

                              <span>{item.quantity}</span>

                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.quantity + 1
                                  )
                                }
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* Subtotal */}
                          <td className="cart-item-subtotal">
                            {formatPrice(
                              item.price * item.quantity
                            )}
                          </td>

                          {/* Remove */}
                          <td>
                            <button
                              className="cart-remove-btn"
                              onClick={() =>
                                removeFromCart(item.id)
                              }
                              aria-label={`Remove ${item.title}`}
                            >
                              <span className="material-symbols-outlined">
                                delete
                              </span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <Link to="/shop" className="continue-shopping">
                  ← Continue Shopping
                </Link>
              </div>

              {/* Cart Totals */}
              <div className="col-lg-4">
                <div className="cart-totals">
                  <h2>Cart Totals</h2>

                  <div className="cart-total-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="cart-total-row">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>

                  <div className="cart-total-row cart-grand-total">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <Link to="/checkout"
                    className="checkout-btn"
                  >
                    Check Out
                  </Link>
                </div>
              </div>

            </div>
          )}
        </div>
      </section>

      {/* Benefits */}
      <Benefits />
    </>
  );
}

export default Cart;