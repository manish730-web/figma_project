import { Link } from "react-router-dom";
import { FaTimes, FaTrash } from "react-icons/fa";
import "./CartSidebar.css";

function CartSidebar({
  isOpen,
  closeCart,
  cartItems,
  removeFromCart,
}) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* Background Overlay */}
      <div
        className={`cart-overlay ${isOpen ? "active" : ""}`}
        onClick={closeCart}
      ></div>

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>

        {/* Header */}
        <div className="cart-sidebar-header">
          <h3>Shopping Cart</h3>

          <button onClick={closeCart} className="cart-close-btn">
            <FaTimes />
          </button>
        </div>

        <hr />

        {/* Cart Products */}
        <div className="cart-sidebar-products">

          {cartItems.length === 0 ? (
            <p className="empty-cart-message">
              Your cart is empty.
            </p>
          ) : (

            cartItems.map((item) => (

              <div className="cart-sidebar-item" key={item.id}>

                <img
                  src={item.thumbnail}
                  alt={item.title}
                />

                <div className="cart-sidebar-info">
                  <h4>{item.title}</h4>

                  <p>
                    {item.quantity} x{" "}
                    <span>${item.price.toFixed(2)}</span>
                  </p>
                </div>

                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  <FaTrash />
                </button>

              </div>

            ))

          )}

        </div>

        {/* Footer */}
        <div className="cart-sidebar-footer">

          <div className="cart-sidebar-subtotal">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <hr />

          <div className="cart-sidebar-buttons">

            <Link
              to="/cart"
              className="sidebar-view-cart"
              onClick={closeCart}
            >
              View Cart
            </Link>

            <Link
            to="/checkout"
              className="sidebar-checkout"
              onClick={closeCart} 
            >
              Checkout
            </Link>

          </div>

        </div>

      </div>
    </>
  );
}

export default CartSidebar;