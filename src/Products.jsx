import { useContext } from "react";
import { CartContext } from "./CartContext";

function Products() {
  const { cartItems, setCartItems } =
    useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000
    },
    {
      id: 2,
      name: "Mobile",
      price: 25000
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000
    }
  ];

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <>
      <h1>Products Page</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <hr />
        </div>
      ))}
    </>
  );
}

export default Products;