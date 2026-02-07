import React from "react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

const ProductsPage = () => {
  const { products, loading, getCartCount } = useCart();

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="products-page">
      <header className="header">
        <h1>Nakh Jewels</h1>
        <div className="cart-info">


            
          <Link
            to="/cart"
            style={{
              color: "white",
            }}
          >
            {" "}
            <span>Cart: {getCartCount()} items</span>
          </Link>



        </div>
      </header>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;