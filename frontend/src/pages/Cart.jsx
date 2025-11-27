import React, { useEffect, useState } from "react";
import "./Cart.css";
import { auth } from "../utils/auth";

const Cart = () => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const user = auth.getUser();
        if (!user) {
            setCart([]);
            return;
        }

        const userId= user.id;

        const storedCart = JSON.parse(localStorage.getItem(`cart_${userId}`)) || [];
        setCart(storedCart);
    }, []);

    const updateLocalStorage = (updatedCart) => {
        const user = auth.getUser();
        if (!user) return;

        const userId= user.id;

        localStorage.setItem(`cart_${userId}`, JSON.stringify(updatedCart));
        setCart(updatedCart);

        window.dispatchEvent(new Event("cartUpdated"));
    };

    const increaseQty = (id) => {
        const updated = cart.map(item =>
            item.idProd === id ? { ...item, qte: item.qte + 1 } : item
        );
        updateLocalStorage(updated);
    };

    const decreaseQty = (id) => {
        const updated = cart
            .map(item =>
                item.idProd === id ? { ...item, qte: Math.max(1, item.qte - 1) } : item
            );
        updateLocalStorage(updated);
    };

    const removeItem = (id) => {
        const updated = cart.filter(item => item.idProd !== id);
        updateLocalStorage(updated);
    };

    const total = cart.reduce((acc, item) => acc + item.prix * item.qte, 0);

    return (
        <div className="cart-container">
            <h1 className="cart-title">Your Cart</h1>

            {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
            ) : (
                <div className="cart-items">
                    {cart.map((item) => (
                        <div className="cart-item" key={item.idProd}>
                            <img
                                src={`http://localhost:8080/api/products/uploads/${item.photoURL}`}
                                alt={item.designation}
                                className="cart-item-image"
                            />

                            <div className="cart-item-info">
                                <h3>{item.designation}</h3>
                                <p>${item.prix.toFixed(2)}</p>

                                <div className="cart-qty">
                                    <button onClick={() => decreaseQty(item.idProd)}>-</button>
                                    <span>{item.qte}</span>
                                    <button onClick={() => increaseQty(item.idProd)}>+</button>
                                </div>

                                <button
                                    className="btn-remove"
                                    onClick={() => removeItem(item.idProd)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {cart.length > 0 && (
                <div className="cart-total">
                    <h2>Total: ${total.toFixed(2)}</h2>
                </div>
            )}

            <button className="btn-checkout" disabled={cart.length === 0} onClick={() => {
                window.location.href = "/checkout";
            }}>
                Proceed to Checkout
            </button>
        </div>
    );
};

export default Cart;
