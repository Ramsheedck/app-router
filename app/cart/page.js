"use client";

import { useCart } from "../../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="grid">
            {cart.map((item) => (
              <div className="card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  width="120"
                  height="120"
                />

                <h3>{item.title}</h3>

                <p>Price: ₹{item.price}</p>

                <p>Quantity: {item.quantity}</p>

                <button onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  style={{ marginLeft: "10px" }}
                >
                  +
                </button>

                <br />
                <br />

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h2 style={{ marginTop: "20px" }}>
            Total Price: ₹{totalPrice.toFixed(2)}
          </h2>
        </>
      )}
    </div>
  );
}