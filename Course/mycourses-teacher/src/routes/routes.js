import { lazy } from "react";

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

export const routes = [
  {
    path: "/",
    element: <Home />,
    protected: false,
  },
  {
    path: "/about",
    element: <About />,
    protected: false,
  },
  {
    path: "/courses",
    element: <Courses />,
    protected: false,
  },
  {
    path: "/teachers",
    element: <Teachers />,
    protected: false,
  },
  {
    path: "/register",
    element: <Register />,
    protected: false,
  },
  {
    path: "/login",
    element: <Login />,
    protected: false,
  },
  {
    path: "/courses/:id",
    element: <CoursesDetail />,
    protected: false,
  },
  {
    path: "/teachers/:id",
    element: <TeachersDetail />,
    protected: false,
  },
  {
    path: "/admin",
    element: <Admin />,
    protected: true,
    children: [
      {
        path: "courses",
        element: <AdminCourse />,
      },
      {
        path: "teachers",
        element: <AdminTeacher />,
      },
      {
        path: "users",
        element: <Teachers />,
      },
    ],
  },
];
