import { createContext, useState } from "react";
//context yaradiriq
//usercontext adi altinda js fayli yaradiriq daha sonra export edirik
export const UserContext = createContext(null);

//daha sonra provider yaradiriq //datani butun apaide paylasmaq ucun
//user state yaratdiq
//provider ile tum komponentlerde paylasdiq
//value ile gonderilen melumati istenilen komponentde istifade etmek olar

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "rovshen",
    surname: "sheyxov",
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
