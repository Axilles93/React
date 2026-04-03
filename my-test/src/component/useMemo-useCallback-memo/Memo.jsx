import React, { memo } from "react";

const Memo = ({ count, testUptadeState }) => {
  //count deyeri deyisende memo render olunacaq
  console.log("memo komponentim render olundu ");

  return <div>MemoCount:{count}</div>;
};

export default memo(Memo);
