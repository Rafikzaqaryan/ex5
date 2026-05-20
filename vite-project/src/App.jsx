import React, { useState, useEffect } from "react";
import { products } from "./Db";
import PostCard from "./components/PostCard";

export default function App() {
  const [name, setName] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const handleSave = () => {
    if (input.trim() === "") return;
    localStorage.setItem("username", input);
    setName(input);
  };

  const logout = () => {
    localStorage.removeItem("username");
    setName("");
    setInput("");
  };

  return (
    <div>
      {!name ? (
        <div className="login-box">
          <div className="login-card">
            <h2>Welcome </h2>

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your name"
            />

            <button onClick={handleSave}>Continue</button>
          </div>
        </div>
      ) : (
        <>
          <div className="header">
            <h2>Welcome, {name} </h2>
            <button onClick={logout}>Logout</button>
          </div>

          <div className="container">
            {products.map((product) => (
              <PostCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
