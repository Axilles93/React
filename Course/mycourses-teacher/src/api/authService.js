import MyApp from "./axios";
//register post
export const registerPost = async (regData) => {
  try {
    const res = await MyApp.post("/register", regData);
    alert("Qeydiyyat ugurla basa catdi");
    console.log(res.data);
    return res.data;
  } catch (error) {
    // Əgər istifadəçi artıq mövcuddursa, backend-dən gələn mesajı göstəririk
    alert(error.response?.data?.message || error.message);
    console.error("Qeydiyyat xətası:", error.response?.data || error.message);
  }
};

export const userList = async () => {
  try {
    const res = await MyApp.get("/users");

    console.log(res);
  } catch (error) {
    console.error("Qeydiyyat xətası:", error.res?.data || error.message);
    alert(error.res?.data || error.message);
  }
};

//login post
export const loginPost = async (logData) => {
  try {
    const res = await MyApp.post("/login", logData);
    alert("Login oldun xeyirli olsun");
    console.log(res.data);
    return res.data;
  } catch (error) {
    alert("qeyddiyyat zamani xeta oldur ", error.res?.data || error.message);
  }
};
export const userDelete = async (id) => {
  try {
    const res = await MyApp.delete(`/users/${id}`);
    return res.data;
  } catch (error) {
    console.error("İstifadəçi silinərkən xəta baş verdi:", error);
    // Burada istifadəçiyə uyğun bir mesaj və ya səhv məlumatı göstərə bilərsiniz.
    throw error; // Hata atılması (istifadəçi funksiyasında daha sonra idarə etmək üçün)
  }
};
