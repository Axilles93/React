import React, { useState, useEffect } from "react";

function WindowSizeComponent() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    // Pəncərə ölçüsünü dəyişəndə işləyəcək funksiya
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Pəncərə ölçüsü dəyişəndə handleResize funksiyasını işə salırıq
    window.addEventListener("resize", handleResize);

    // Cleanup funksiyası: Component unmount olarkən event listener-i silirik
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Bu effekt yalnız bir dəfə, komponent mount olunduqda işə düşəcək

  return (
    <div>
      <p>Genişlik: {windowSize.width}px</p>
      <p>Hündürlük: {windowSize.height}px</p>
    </div>
  );
}

export default WindowSizeComponent;
