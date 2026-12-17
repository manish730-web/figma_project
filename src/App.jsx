import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Home from "./components/home/Home";
import Shop from "./components/shop/Shop";
import Contact from "./components/contact/Contact";
import Footer from "./components/Footer/Footer";
import ProductDetails from "./components/shop/ProductDetails/ProductDetails";
import Cart from "./components/Cart/Cart";
import CartSidebar from "./components/Cart/CartSidebar";
import Compare from "./components/shop/Compare/Compare";
import Checkout from "./components/Checkout/Checkout";
import Blog from "./components/Blog/Blog";

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [compareItems, setCompareItems] = useState([]);

  // Add product to cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previousItems, { ...product, quantity }];
    });
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Add To Compare
  const addToCompare = (product) => {
    setCompareItems((previousItems) => {
      const alreadyExists = previousItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        alert("Product already added!");
        return previousItems;
      }

      if (previousItems.length >= 3) {
        alert("You can compare only 3 products!");
        return previousItems;
      }

      return [...previousItems, product];
    });
  };

  // Remove From Compare
  const removeFromCompare = (id) => {
    setCompareItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  //cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );


  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount}
        openCart={() => setCartOpen(true)}
      />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} addToCompare={addToCompare} />} />

        <Route
          path="/shop"
          element={<Shop addToCart={addToCart} />}
        />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} addToCompare={addToCompare} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />
        <Route
          path="/compare"
          element={
            <Compare
              compareItems={compareItems}
              addToCart={addToCart}
              removeFromCompare={removeFromCompare}
              addToCompare={addToCompare}
            />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout cartItems={cartItems} />}
        />
        <Route path="/contct" element={<Contact />} />
        <Route
          path="/blog" element={<Blog />} />
      </Routes>
      <CartSidebar
        isOpen={cartOpen}
        closeCart={() => setCartOpen(false)}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />
      <Footer />
    </BrowserRouter>
  );
}



export default App;