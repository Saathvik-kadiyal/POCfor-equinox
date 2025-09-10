import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromWishlist,
  clearWishlist,
} from "../store/slice/productSlice.js";
import "./Wishlist.css";
import Card from "../components/Card.jsx";

const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.products.wishlist);

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-container">
        <h2>My Wishlist</h2>
        <p className="wishlist-empty">Your wishlist is empty</p>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <h2>My Wishlist</h2>
        <button
          className="wishlist-clear-btn"
          onClick={() => dispatch(clearWishlist())}
        >
          Clear Wishlist
        </button>
      </div>

      <div className="wishlist-grid">
        {wishlist.map((product) => (
          <div key={product.id} className="wishlist-card">
            <Card
              id={product.id}
              title={product.title}
              price={product.price}
              thumbnail={product.thumbnail}
              onClick={() => dispatch(removeFromWishlist(product.id))}
              btnColor="red"
              btnText="Remove"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
