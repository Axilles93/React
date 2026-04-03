import { createContext, useContext, useState } from "react";
import MyApp from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [show, setShow] = useState(null);
  const [showAdmForm, setshowAdmForm] = useState(null);

  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [users, setUsers] = useState(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser && savedUser !== undefined) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error("JSON parse xətası:", e);
        return null;
      }
    }
    return;
  });

  //log Out user duymesi ucun
  const logOut = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUsers(null);
  };

  //login
  const loginContext = (data) => {
    localStorage.setItem("token", data.token);

    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.token);
    setUsers(data.user);
  };

  //kurs POst
  const coursePost = async (coursData) => {
    try {
      const res = await MyApp.post("/courses", coursData);
      setCourses((prev) => [...prev, res.data]);
      alert("Kurs data gonderildi");
      return res.data;
    } catch (error) {
      alert(error.res?.data || error.message);
    }
  };

  //kurs id
  const courseGetId = async (id) => {
    try {
      const res = await MyApp.get(`/courses/${id}`);
      alert("kursun id si geldi");
      console.log(res);
      return res.data;
    } catch (error) {
      alert(error.res?.data || error.message);
    }
  };

  //kurs edit
  const coursePut = async (id, editCourseData) => {
    try {
      const res = await MyApp.put(`/courses/${id}`, editCourseData);
      setCourses((prev) =>
        prev.map((item) => (item.id === id ? res.data : item)),
      );
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  //teachers put

  const teacherPut = async (id, editTeacherData) => {
    try {
      const res = await MyApp.put(`/teachers/${id}`, editTeacherData);
      setTeachers((prev) =>
        prev.map((item) => (item.id === id ? res.data : item)),
      );
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };
  //  getCourse funksiyası paginatonlu
  const getCoursePage = async (page = 1) => {
    const res = await MyApp.get(`/courses?page=${page}`);
    // res.data birbaşa siyahı deyil, obyekt olduğu üçün .items-i götürürük
    const data = res.data.items || [];
    setCourses(data);
    // backend-dən gələn total səhifə sayı
    return res.data.totalPages || 1;
  };

  //allgetCourses paginationsuz

  const getCourseAll = async () => {
    try {
      const res = await MyApp.get("/courses/all");
      setCourses(res.data); // Sadəcə state-i yenilə
      return res.data; // Datanı funksiyadan çölə qaytar
    } catch (error) {
      console.log(error);
    }
  };
  //teachers get
  const teacherGetAll = async () => {
    try {
      const res = await MyApp.get("/teachers/all");
      setTeachers(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  //  getCourse funksiyası
  const getTeacherPage = async (page = 1) => {
    const res = await MyApp.get(`/teachers?page=${page}`);
    // res.data birbaşa siyahı deyil, obyekt olduğu üçün .items-i götürürük
    const data = res.data.items || [];
    setTeachers(data);
    // backend-dən gələn total səhifə sayı
    return res.data.totalPages || 1;
  };

  const getTeachersId = async (id) => {
    try {
      const res = await MyApp.get(`/teachers/${id}`);

      return res.data;
    } catch (error) {
      console.log(error.res?.data || error.message);
      alert("Qeydiyyat zamani xeta yarandi");
    }
  };
  //teachers post
  const teacherPost = async (teacherData) => {
    try {
      const res = await MyApp.post("/teachers", teacherData);
      setTeachers((prev) => [...prev, res.data]);
      alert("Teacher data gonderildi");
      return res.data;
    } catch (error) {
      alert(error.res?.data || error.message);
    }
  };

  // Açma və bağlama funksiyası
  const handleRegBtnShow = () => {
    console.log("basildi");
    setShow("register");
  };
  const handleLogBtnShow = () => {
    console.log("basildi");
    setShow("login");
  };
  const handleClose = () => {
    console.log("basildi");
    setShow(null);
  };

  return (
    <AuthContext.Provider
      value={{
        showAdmForm,
        setshowAdmForm,
        handleRegBtnShow,
        handleLogBtnShow,
        courses,
        handleClose,
        teacherPost,
        show,
        getTeachersId,
        teacherGetAll,
        teacherPut,
        coursePut,
        courseGetId,
        coursePost,
        loginContext,
        logOut,

        getCourseAll,
        teachers,
        getCoursePage,
        getTeacherPage,

        token,
        users,
        setShow,
        setTeachers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export const useMYAuth = () => useContext(AuthContext);
