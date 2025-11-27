import React, { useEffect, useState } from "react";
import { auth } from "../utils/auth";
import "./Checkout.css";
import { createCommande } from "../api/commandeApi";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loggedUser = auth.getUser();
        setUser(loggedUser);

        if (loggedUser) {
            const storedCart = JSON.parse(localStorage.getItem(`cart_${loggedUser.id}`)) || [];
            setCart(storedCart);
        }
    }, []);

    const total = cart.reduce((acc, item) => acc + item.prix * item.qte, 0);


    const handleCheckout = async () => {
        try {
            const order = {
                user: { id: user.id },
                userName: user.username,
                produits: cart.map(item => ({
                    idProd: item.idProd,
                    qte: item.qte
                })),
                total: total,
                date: new Date().toISOString().split('T')[0]
            };

            await createCommande(order);
            console.log("ORDER TO SEND:", order);

            alert("Order placed successfully!");
            navigate("/");

            localStorage.removeItem(`cart_${user.id}`);
            window.dispatchEvent(new Event("cartUpdated"));
        } catch (error) {
            console.error("Error placing order:", error);
            alert("Failed to place order. Please try again.");
        }

    };

    if (!user) {
        return <p>You must be logged in to checkout.</p>;
    }

    return (
        <div className="checkout-container">
            <h1>Checkout</h1>

            <section className="checkout-section">
                <h2>Buyer Information</h2>
                <div className="checkout-user-info">
                    <p><strong>Username:</strong> {user.username}</p>
                </div>
            </section>

            <section className="checkout-section">
                <h2>Your Order</h2>

                {cart.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <div className="checkout-items">
                        {cart.map((item) => (
                            <div key={item.idProd} className="checkout-item">
                                <img
                                    src={`http://localhost:8080/api/products/uploads/${item.photoURL}`}
                                    alt={item.designation}
                                />

                                <div className="checkout-item-info">
                                    <h3>{item.designation}</h3>
                                    <p>Price: ${item.prix}</p>
                                    <p>Qty: {item.qte}</p>
                                    <p>Subtotal: ${(item.prix * item.qte).toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {cart.length > 0 && (
                <section className="checkout-total">
                    <h2>Total: ${total.toFixed(2)}</h2>
                    <button className="checkout-btn" onClick={handleCheckout}>
                        Confirm Order
                    </button>
                </section>
            )}
        </div>
    );
}
