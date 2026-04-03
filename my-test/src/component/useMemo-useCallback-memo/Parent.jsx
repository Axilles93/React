import React, { useState, useCallback } from "react";
import Child from "./Child";

const Parent = () => {
  //useCallback ilə boş array ([]) istifadə etmək, yalnız funksiyaların ilk renderdə yaradılmasına səbəb olacaq və beləliklə, bu funksiyalar Child komponentinin yenidən render olunmasına səbəb olmayacaq.
  //useCallback olmadan, funksiyalar hər renderdə yenidən yaradılır və bu, bəzən lazımsız renderlərə və performans problemlərinə səbəb ola bilər.
  const [count, setCount] = useState(0);
  const [countd, setCountd] = useState(0);
  console.log("parent render olundu");

  // Increment funksiyası
  const increment = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  // Decrement funksiyası
  const decrement = useCallback(() => {
    setCountd(countd - 1);
  }, [countd]);

  return (
    <Child
      onClick={increment}
      onDecrement={decrement}
      count={count}
      countd={countd}
    />
  );
};

export default Parent;
