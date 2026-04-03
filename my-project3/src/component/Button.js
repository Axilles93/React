import React from "react";
import "../component/Button.css";
const Button = (props) => {
  const { content, handleClick } = props;
  return (
    <>
      <button onClick={handleClick}>{content}</button>
    </>
  );
};

//yada bele ede bilerik
// const Button = (props) => {
//   const { content } = props;
//   return (
//     <>
//       {/* <button onClick={props.handleClick}>{content}</button> */}
//       {/* //bele yaza bilerik  */}
//       <button
//         onClick={() => {
//           props.handleClick();
//         }}
//       >
//         {content}
//       </button>
//     </>
//   );
// };

export default Button;
