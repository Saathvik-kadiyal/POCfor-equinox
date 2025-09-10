import React, { useEffect, lazy, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist, getProducts } from "../store/slice/productSlice.js";
import "./Products.css";

const Card = lazy(() => import("../components/Card.jsx"));

const Product = () => {
  const dispatch = useDispatch();
  const { products, status, error, wishlist } = useSelector((state) => state.products);

  const [sort, setSort] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(getProducts());
    }
  }, [status, dispatch]);

  const wishlistIds = useMemo(() => new Set(wishlist.map((item) => item.id)), [wishlist]);

  const sortedItems = useMemo(() => {
    let sorted = [...products];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "alpha-asc") sorted.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "alpha-desc") sorted.sort((a, b) => b.title.localeCompare(a.title));
    return sorted;
  }, [sort, products]);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "rejected") return <p>{error}</p>;

  return (
    <div className="product-container">
      <div className="product-header">
        <h2>Products</h2>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="product-select"
        >
          <option value="">Sort By</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="alpha-asc">Alphabetical: A → Z</option>
          <option value="alpha-desc">Alphabetical: Z → A</option>
        </select>
      </div>

      <div className="product-grid">
        {sortedItems.map((product) => {
          const isInWishlist = wishlistIds.has(product.id);
          return (
            <Card
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              thumbnail={product.thumbnail}
              onClick={() => dispatch(addToWishlist(product))}
              btnColor="blue"
              btnText={isInWishlist ? "Added" : "Add to Wishlist"}
              disable={isInWishlist}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Product;
