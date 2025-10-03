import React, { useState } from "react";
import { useCart } from "../../Cartcontext/Cartcontext";
import './Checkout.css'

const Checkout = () => {
    const { cart, clearcart } = useCart();

    const [formData, setFormData] = useState({
        name: "",
        address: "",
        paymentMethod: "COD",
    });

    const total = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handlePlaceOrder = () => {
        if (!formData.name || !formData.address) {
            alert("Please fill all details before placing order!");
            return;
        }

        alert(
            `Order placed successfully!\n\nName: ${formData.name}\nAddress: ${formData.address}\nPayment: ${formData.paymentMethod}\nTotal: ₹${total}`
        );
        clearcart();
    };

    return (
        <div className="checkout-container">
            <h2 className="checkout-title">Checkout</h2>
            {
                cart.length === 0 ? (
                    <p className="empty-cart">Your Cart is empty</p>
                ) : (
                    <>
                        <ul className="checkout-items">
                            {cart.map((item) => (
                                <li key={item.id} className="checkout-item">
                                    {item.name} * {item.quantity} = ₹{item.price * item.quantity}
                                </li>
                            ))}
                        </ul>

                        <h3 className="Checkout total">Total :  ₹{total}</h3>

                        <div className="checkout-form">
                            <h3>Enter Your Details</h3>

                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="checkout-input"
                            />

                            <textarea
                                name="address"
                                placeholder="Shipping Address"
                                value={formData.address}
                                onChange={handleChange}
                                className="checkout-textarea"
                            />

                            <select
                                name="paymentMethod"
                                value={formData.paymentMethod}
                                onChange={handleChange}
                                className="checkout-select"
                            >
                                <option value="COD">Cash on Delivery</option>
                                <option value="Card">Credit/Debit Card</option>
                                <option value="UPI">UPI</option>
                            </select>

                            <button onClick={handlePlaceOrder} className="checkout-button">
                                Place Order
                            </button>
                        </div>
                    </>
                )
            }
        </div >
    )
}

export default Checkout;