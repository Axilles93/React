import React from "react";
//Ən sadə şərt yoxlanması üsulu if əməliyyatıdır.
// function IfSertler({ isLoggedIn }) {
//   if (isLoggedIn) {
//     return <h1>Hoş gəlmisiniz!</h1>;
//   } else {
//     return <h1>Zəhmət olmasa daxil olun!</h1>;
//   }
// }

//ternary (Şərti) Operatoru İlə Şərt

// const IfSertler = ({ isLoggedIn }) => {
//   return (
//     <div>
//       {isLoggedIn ? (
//         <h1>Hoş gəlmisiniz!</h1>
//       ) : (
//         <h1>Zəhmət olmasa daxil olun! ternary</h1>
//       )}
//     </div>
//   );
// };

//&& İlə Şərt
//Bu nümunədə, əgər unreadMessages 0-dan böyükdürsə, "Yeni mesajlarınız var!" mesajı göstəriləcək. Əks halda heç nə göstərilməyəcək.
const IfSertler = () => {
  const unreadMessages = 5;
  return <div>{unreadMessages > 0 && <p>Yeni mesajlarınız var!</p>}</div>;
};

export default IfSertler;
