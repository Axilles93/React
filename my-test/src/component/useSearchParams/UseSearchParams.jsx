import React from "react";
import { useSearchParams } from "react-router-dom";

const UseSearchParams = () => {
  const [searchParams] = useSearchParams(); //urldeki parametrleri alir
  console.log(searchParams);
  //parametrleri oxumaq ucun
  const query = searchParams.get("q"); //urldeki q herfini alir

  return (
    <div>
      <p>{query}</p>
    </div>
  );
};

export default UseSearchParams;
