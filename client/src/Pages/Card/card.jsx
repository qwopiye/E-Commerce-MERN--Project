import { useState } from "react";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Smart Watch",
      price: 120,
      quantity: 0,
      image: "/Watch.jpg",
    },
    {
      id: 2,
      name: "Running Shoes",
      price: 150,
      quantity: 0,
      image: "/Shoes.jpg",
    },
    {
      id: 3,
      name: "wirelessheadphone",
      price: 90,
      quantity: 0,
      image: "/wirelessheadphone.jpg",
    },
    {
      id: 4,
      name: "Laptop Backpack",
      price: 90,
      quantity: 0,
      image: "/Laptop Backpack.jpg",
    },
     {
      id: 3,
      name: "bluetooth speaker",
      price: 90,
      quantity: 0,
      image: "/Bluetooth Speaker.jpg",
    },
      {
      id: 3,
      name: "Gaming Mouse",
      price: 90,
      quantity: 0,
      image: "/Gaming Mouse.jpg",
    },
  ]);


  const increaseQty = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQty = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };


  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };


  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

   
      <div className="cart-items">
        <h2>Shopping Cart</h2>

        {cartItems.map(item => (
          <div key={item.id} className="cart-card">

            <img src={item.image} alt={item.name} />

            <div className="details">
              <h3>{item.name}</h3>
              <p>${item.price}</p>

              <div className="qty">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
            </div>

            <div className="right">
              <p>${item.price * item.quantity}</p>
              <button onClick={() => removeItem(item.id)}>Remove</button>
            </div>

          </div>
        ))}

      </div>

  
      <div className="cart-summary">
        <h3>Order Summary</h3>

        <p>Total Items: {cartItems.length}</p>
        <h2>Total: ${total}</h2>

        <button className="checkout">Proceed to Checkout</button>
      </div>

    </div>
  );
}; 

export default Cart;
