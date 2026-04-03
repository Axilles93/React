import React, { useEffect, useState } from "react";

const UseEffect = () => {
  const [firstname, setFirstname] = useState("ismayilov");
  const [lastname, setLastname] = useState("kenan");
  //
  useEffect(() => {
    console.log("her zaman calisir");
  });

  // ikici parametr array verilende,bu komponent yuklendiyende sen bir defe calis,dahada calisma
  useEffect(() => {
    console.log("komponent ilk render edildiginde calir ");
  }, []);

  //

  //
  useEffect(() => {
    console.log(
      "komponent ilk render edildigin ,firstname in deyeri deyisildiyinde calirsir "
    );
  }, [firstname]);

  //
  useEffect(() => {
    console.log(
      "komponent ilk render edildigin ,lastname in deyeri deyisildiyinde calirsir"
    );
  }, [lastname]);

  return (
    <div>
      <button
        onClick={() => {
          setFirstname("sheyx");
        }}
      >
        Adi deyistir:{firstname}
      </button>
      <button
        onClick={() => {
          setLastname("sheyxov");
        }}
      >
        Familyani deyistir:{lastname}
      </button>
    </div>
  );
};

export default UseEffect;
