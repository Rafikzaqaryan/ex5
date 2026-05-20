import React, { useState } from "react";
import { CiHeart } from "react-icons/ci";

export default function PostCard({ product }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <img src={product.img} alt={product.title} className="card-img" />

      <div className="card-content">
        <h3>{product.title}</h3>

        <div className="bottom">
          <div className="price">${product.price}</div>
          <div
            onClick={() => setLiked(!liked)}
            className={`like-btn ${liked ? "liked" : ""}`}
          >
            <CiHeart className="heart-icon" />
          </div>
          <div className="counter">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>
      </div>
    </div>
  );
}
