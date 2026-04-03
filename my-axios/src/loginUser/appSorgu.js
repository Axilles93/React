import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // Əsas URL
  headers: {
    "Content-Type": "application/json",
  },
});

const getLogin = async () => {
  try {
    const response = await api.get("/users");
    console.log(response);
  } catch (error) {
    console.log(error, "Xeta bas verdi");
  }
};

const postLogin = async (email, password) => {
  try {
    const response = await api.post("/users", {
      email,
      password,
    });

    console.log("Yeni istifadeci:", response.data); // Yeni istifadəçi
  } catch (error) {
    console.error("POST Error:", error);
  }
};

const putLogin = async (userId, email, password) => {
  try {
    const response = await api.put(`/users/${userId}`, {
      email,
      password,
    });
    console.log("yenilenmis istifadeci", response.data); // Yenilənmiş istifadəçi məlumatlarını göstəririk
  } catch (error) {
    console.error("PUT Error:", error);
  }
};

const deleteLogin = async (userId) => {
  try {
    const response = await api.delete(`/users/${userId}`);
    console.log("User Deleted:", response.data); // Silinmiş istifadəçi barədə məlumat
  } catch (error) {
    console.error("DELETE Error:", error);
  }
};
