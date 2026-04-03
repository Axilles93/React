import React from "react";

const HelloWord = () => {
  return (
    <div>
      <input type="checkbox" name="" id="" defaultChecked />
      <br />
      <div className="dyer">Mustafa</div>
      <br />
      <div>
        <label htmlFor="daxil">Ad</label>
        <input type="text" name="daxil" />
      </div>
      <br />
      <div style={{ fontSize: "24px", fontWeight: "600" }}>React dersleri</div>
      <br />
      <div>
        <input type="text" defaultValue={"50"} />
      </div>
    </div>
  );
};
//Reactde style la ozellikler veren zaman camel case mentiqinden istifade olunmalidir
//defaultChecked
//defaultValue={" "}
//htmlFor=" "
//className=" "
//style={{}}
//javadan ferqli bunlar olmalidir

export default HelloWord;
