// const Count = () => {
//birinci numne
// const [numb, setNumb] = useState(0);
// function handleClick() {
//   setNumb((numb) => numb + 1);

//   console.log(numb);
// }
// return (
//   <div>
//     <h1>{numb}</h1>
//     <button onClick={handleClick}>Artir</button>
//   </div>
// );

//ikinci numne

// const [adimChange, setName] = useState("sheyx");
// function handleClick() {
//   setName("samir");
// }

// return (
//   <>
//     <button onClick={handleClick}>deyis</button>
//     <h1>{adimChange}</h1>
//   </>
// );
// };
//ucuncu numune

import React from "react";

const Count = (props) => {
  let { dataMY } = props;

  function removeUser(index) {
    props.removeUser(index);
  }
  return (
    <div style={{ color: "red" }}>
      <ul>
        {dataMY?.map((item, index) => {
          return (
            <li key={index}>
              {item}
              <span
                onClick={() => {
                  removeUser(index);
                }}
              >
                {" "}
                X
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Count;
