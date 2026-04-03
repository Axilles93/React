import React from "react";

const Prevendefault = () => {
  const handleSubmit = (e) => {
    e.preventDefault(); //fomr sehifesi yenilenmesin
    console.log("form gonderildi");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" />
        <button type="submit">Gonder</button>
      </form>
    </div>
  );
};

export default Prevendefault;
