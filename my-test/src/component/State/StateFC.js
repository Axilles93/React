import React, { useState } from "react";

function StateFC(props) {
  // 1) State yaradılır
  const [number, setNumber] = useState(0);

  // 2) Azalt funksiyası
  function decrease() {
    setNumber(number - 1);
  }

  // 3) Artır funksiyası
  function increase() {
    setNumber(number + 1);
  }

  // 4) Reset funksiyası
  function reset() {
    setNumber(0);
  }

  return (
    <>
      <h1>Number: {number}</h1>

      <button style={props.style} onClick={decrease}>
        Azalt
      </button>

      <button style={{ ...props.style, background: "blue" }} onClick={increase}>
        Artır
      </button>

      <button style={{ ...props.style, background: "gray" }} onClick={reset}>
        Reset
      </button>
    </>
  );
}
//...props.style — buna spread operator deyilir.
//props.style içindəki bütün style-ları kopyalayır:props.style içində olan bütün style-ları götürmək üzərinə əlavə olaraq background: "blue" yazmaq
export default StateFC;
