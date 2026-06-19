import { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cartItems } = useContext(CartContext);

  return (
    <>
      <h1>Cart Page</h1>

      {cartItems.length === 0 ? (
        <h3>No Items in Cart</h3>
      ) : (
        cartItems.map((item, index) => (
          <div key={index}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <hr />
          </div>
        ))
      )}
    </>
  );
}

export default Cart;
