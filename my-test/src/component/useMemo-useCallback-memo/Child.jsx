import React from "react";

const Child = ({ onClick, onDecrement, count, countd }) => {
  console.log("Child komponenti render olundu");

  return (
    <div>
      <button
        onClick={() => {
          onClick(); // Increment funksiyasını çağırır
        }}
      >
        İncrement et
      </button>
      <p>Count: {count}</p>
      <button
        onClick={() => {
          onDecrement(); // Decrement funksiyasını çağırır
        }}
      >
        Decrement et
      </button>
      <p>Countd: {countd}</p>
    </div>
  );
};

export default Child;
