import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);
  const appStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: isDark ? "#121212" : "#f2f2f2",
    color: isDark ? "#fff" : "#000",
    transition: "0.5s",
  };

  return (
    <div style={appStyle}>
      <h1>🧮 Counter App + Theme Toggle</h1>
      <p style={{ fontSize: "24px" }}>Count: {count}</p>
      <div>
        <button onClick={() => setCount(count + 1)}>Increment ➕</button>
        <button onClick={() => setCount(count - 1)}>Decrement ➖</button>
        <button onClick={() => setCount(0)}>Reset 🔁</button>
      </div>
      <br />
      <button onClick={toggleTheme}>
        Switch to {isDark ? "Light ☀️" : "Dark 🌙"} Theme
      </button>
    </div>
  );
}

export default App;

