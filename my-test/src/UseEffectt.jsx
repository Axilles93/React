import React, { useEffect, useState } from "react";

const UseEffectt = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    // Bu effekt yalnız komponentin mount olunması zamanı işləyəcək.
    console.log("Komponent render edildi ");
  });
  useEffect(() => {
    // Bu effekt yalnız komponentin mount olunması zamanı işləyəcək.
    console.log("bir defe komponet acilanda render olunu ");
  }, []);
  useEffect(() => {
    // Bu effekt yalnız komponentin mount olunması zamanı işləyəcək.
    console.log("Count detisdiyinde  render edildi ");
  }, [count]);
  return (
    <div>
      <p>Sayı: {count}</p>
      <button onClick={() => setCount(count + 1)}>Artır</button>
    </div>
  );
};

export default UseEffectt;
