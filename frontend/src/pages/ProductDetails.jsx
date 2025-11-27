import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./Products.css"; // reuse your existing CSS

const ProductDetails = () => {
    const { id } = useParams(); // get id from URL
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error("Error fetching product details:", error);
            }
        };

        fetchProductDetails();
    }, [id]);

    if (!product) return <p>Loading product details...</p>;

    return (
        <div className="products-container">
            <h1 className="products-title">{product.designation}</h1>

            <div className="product-details-card">
                {product.photoURL && (
                    <div className="product-image-wrapper">
                        <img
                            src={`http://localhost:8080/api/products/uploads/${product.photoURL}`}
                            alt={product.designation}
                            className="product-image"
                        />
                    </div>
                )}

                <div className="product-info">
                    <p className="product-price"><strong>Price:</strong> ${product.prix.toFixed(2)}</p>
                    <p><strong>Category:</strong> {product.categorie?.libelle || "N/A"}</p>
                    <p><strong>Quantity:</strong> {product.qte}</p>

                    <button
                        className="btn btn-add-to-cart"
                        onClick={() => alert(`Added ${product.designation} to cart`)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
