import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./Products";
import Cart from "./Cart";
import CartProvider from "./CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <nav>
          <Link to="/products">Products</Link> |
          <Link to="/cart"> Cart</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;