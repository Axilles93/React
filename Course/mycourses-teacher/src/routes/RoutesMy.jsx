import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import ProtextedRouted from "./ProtextedRouted";

// Lazy importlar
const Home = lazy(() => import("../components/navbar/Home"));
const About = lazy(() => import("../components/navbar/About"));
const Courses = lazy(() => import("../components/navbar/courses/Courses"));
const Teachers = lazy(() => import("../components/navbar/teachers/Teachers"));
const Register = lazy(() => import("../components/navbar/register/Register"));
const Login = lazy(() => import("../components/navbar/login/Login"));
const Admin = lazy(() => import("../components/navbar/admin/Admin"));
const CoursesDetail = lazy(
  () => import("../components/navbar/courses/CoursesDetail"),
);
const TeachersDetail = lazy(
  () => import("../components/navbar/teachers/TeachersDetail"),
);
const AdminCourse = lazy(
  () => import("../components/navbar/admin/AdminCourse"),
);
const AdminTeacher = lazy(
  () => import("../components/navbar/admin/AdminTeacher"),
);
const RoutesMy = () => {
  return (
    <Routes>
      {/* Hər kəsə açıq səhifələr */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/teachers" element={<Teachers />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/courses/:id" element={<CoursesDetail />} />
      <Route path="/teachers/:id" element={<TeachersDetail />} />
      {/* Yalnız login olanlar üçün qorunan hissə */}
      <Route element={<ProtextedRouted />}>
        <Route path="/admin" element={<Admin />}>
          <Route path="courses" element={<AdminCourse />} />
          {/* URL: /admin/courses */}
          <Route path="teachers" element={<AdminTeacher />} />
          {/* URL: /admin/teachers */}
          <Route path="users" element={<Teachers />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default RoutesMy;
