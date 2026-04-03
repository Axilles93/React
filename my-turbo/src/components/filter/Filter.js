import React from "react";
import "../filter/Filter.css";

const Filter = () => {
  return (
    <>
      <div>
        <input type="text" placeholder="Markanı yazın" />
        <datalist>
          <option value="BMW" />
          <option value="Mercedes" />
        </datalist>
      </div>

      <select className="model">
        <option value="">Model</option>
      </select>
      <div className="tab_btn">
        <button>Hamısı</button>
        <button>Yeni</button>
        <button>Sürülmüş</button>
      </div>
      <select name="" id="" className="city">
        <option value="">Şəhət</option>
      </select>
      <div className="price">
        <input type="number" placeholder="Qiymət,min." />
        <input type="number" placeholder="mak." />
      </div>
      <select name="" id="" className="money">
        <option value="">AZN</option>
      </select>
      <div className="check">
        <label htmlFor="">Kredit</label>
        <input type="checkbox" />
      </div>
      <div className="check">
        <label htmlFor="">Barter</label>
        <input type="checkbox" />
      </div>
      <select className="ban">
        <option value="">Ban növü</option>
      </select>
      <div className="year">
        <input type="number" className="input" placeholder="İl, min." />
        <input type="number" className="input" placeholder="maks." />
      </div>
    </>
  );
};

export default Filter;
