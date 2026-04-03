import React, { useState } from "react";

const Dropdown = () => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen((prev) => !prev)}>
        {/* open Ekranda true	Menyu Bagla ,false	Menyu Ac */}
        Menyu
        {open ? "Bagla" : "Ac"}
      </button>
      {/* eger open true dursa menyu goster deyilse gosterme */}
      {open && (
        <div
          style={{
            marginTop: "10px",
            padding: "10px",
            background: "blue",
            width: "200px",
          }}
        >
          <p>Menyu 1</p>
          <p>Menyu 2</p>
          <p>Menyu 3</p>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
