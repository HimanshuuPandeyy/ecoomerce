import { FaTrashAlt } from "react-icons/fa";
import { PiShoppingCartFill } from "react-icons/pi";
import './Cartpage.css'
import { useCart } from "../../Cartcontext/Cartcontext";
import { Link } from "react-router-dom";

const Cartpage = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  // Calculate subtotal
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  return (
    <div className="cart-container">
      <h2 className="cart-title"><PiShoppingCartFill />   Your Cart</h2>

      <div className="cart-wrapper">
        <div className="cart-left">
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-image" />
                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p className="cart-price">₹{item.price}</p>
                  <input type="number" value={item.quantity} readOnly />
                </div>
                <FaTrashAlt className="cart-delete"
                  onClick={() => removeFromCart(item.id)} />
              </div>
            ))
          )}
        </div>

        <div className="cart-right">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Total Items</span>
            <span>{cart.length}</span>
          </div>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="summary-line total">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="cart-actions">
            <button className="btn continue">← Continue Shopping</button>
            <Link to="/checkout">
              <button className="btn checkout">Proceed to Checkout</button>
            </Link>
            <button className="btn clear" onClick={clearCart}>Clear Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cartpage;