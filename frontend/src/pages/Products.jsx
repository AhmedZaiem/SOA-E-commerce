import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // for navigation
import "./Products.css";
import { auth } from "../utils/auth";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const navigate = useNavigate();

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get("http://localhost:8080/api/products");
                setProducts(response.data);
                setFilteredProducts(response.data);
            } catch (error) {
                alert("Error fetching products: " + error.message);
            }
        };
        fetchProducts();
    }, []);

    // Fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/categories");
                setCategories(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchCategories();
    }, []);

    //filter products  
    useEffect(() => {
        let filtered = [...products];

        if (searchTerm) {
            filtered = filtered.filter(p =>
                p.designation.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedCategory) {
            filtered = filtered.filter(p => p.categorie?.idCat === Number(selectedCategory));
        }

        setFilteredProducts(filtered);
    }, [searchTerm, selectedCategory, products]);

    
    const handleViewDetails = (id) => {
        navigate(`/details/${id}`);
    };

    const addToCart = (product) => {
        const user = auth.getUser();
        if (!user) {
            alert("Please log in to add items to your cart.");
            return;
        }

        const userId= user.id;

        let cart = JSON.parse(localStorage.getItem(`cart_${userId}`)) || [];

        const existing = cart.find(item => item.idProd === product.idProd);

        if (existing) {
            existing.qte += 1;
        } else {
            cart.push({ ...product, qte: 1 });
        }
        localStorage.setItem(`cart_${userId}`, JSON.stringify(cart));
        alert(`${product.designation} added to cart`);

        window.dispatchEvent(new Event("cartUpdated"));
    }

    return (
        <div className="products-container">
            <h1 className="products-title">Our Products</h1>

            {/* Filters */}
            <div className="products-filters">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="search-input"
                />

                <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    className="category-select"
                >
                    <option value="">All Categories</option>
                    {categories.map(c => (
                        <option key={c.idCat} value={c.idCat}>{c.libelle}</option>
                    ))}
                </select>
            </div>

            {/* Product grid */}
            <div className="product-grid">
                {filteredProducts.map((p) => (
                    <div className="product-card" key={p.idProd}>
                        {p.photoURL && (
                            <div className="product-image-wrapper">
                                <img
                                    src={`http://localhost:8080/api/products/uploads/${p.photoURL}`}
                                    alt={p.designation}
                                    className="product-image"
                                />
                            </div>
                        )}
                        <div className="product-info">
                            <h3 className="product-name">{p.designation}</h3>
                            <p className="product-price">${p.prix.toFixed(2)}</p>

                            {/* Buttons */}
                            <div className="product-buttons">
                                <button
                                    className="btn btn-add-to-cart"
                                    onClick={() => addToCart(p)}
                                >
                                    Add to Cart
                                </button>
                                <button
                                    className="btn btn-view-details"
                                    onClick={() => handleViewDetails(p.idProd)}
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
