import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => setCount(0);

  return (
    <div className="counter-container">
  <div className="counter-card">
    <h1 className="counter-title">Counter</h1>

    <div className="counter-value">
      {count}
    </div>

    {count === 0 && (
      <p className="warning">Minimum limit reached</p>
    )}

    <div className="button-group">
      <button
        className="btn-decrement"
        onClick={decrement}
        disabled={count === 0}
      >
        Decrement
      </button>

      <button
        className="btn-reset"
        onClick={reset}
      >
        Reset
      </button>

      <button
        className="btn-increment"
        onClick={increment}
      >
        Increment
      </button>
    </div>
  </div>
</div>
    
  );
};

export default Counter;
