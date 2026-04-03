import React, { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import "../admin/Admin.css";
import Button from "../../../reausable/Button";

import FormCourse from "./FormCourse";
import Formteacher from "./Formteacher";

import { useMYAuth } from "../../../hooks/AuthContext";

const Admin = () => {
  const { teacherGetAll, showAdmForm, setshowAdmForm, getCourseAll } =
    useMYAuth();
  const [editData, setEditData] = useState(null);
  const [view, setView] = useState("course");

  // Başlıqlar
  const titles = {
    course: "Kurslar Bölməsi",
    teacher: "Müəllimlər Bölməsi",
  };

  useEffect(() => {
    const fetcAll = async () => {
      teacherGetAll();
      getCourseAll();
    };
    fetcAll();
  }, []);

  const formClose = () => {
    setshowAdmForm(null);
    setEditData(null);
  };

  const openForm = (type) => {
    setshowAdmForm(type);
  };

  return (
    <div className="container_admin">
      <div className="header_left">
        <aside>
          <h2>Menular</h2>
          <NavLink to="courses" onClick={() => setView("course")}>
            Courses
          </NavLink>

          <NavLink to="teachers" onClick={() => setView("teacher")}>
            Teachers
          </NavLink>
          <NavLink to="users">Users</NavLink>
        </aside>
      </div>
      <div className="header_right">
        <div className="headerAdmin">
          <label htmlFor="">{titles[view]}</label>
          <Button
            content={"Əlave et"}
            handclickBtn={() => {
              setEditData(null); // Əvvəlcə köhnə datanı təmizləyirik (Yeni kurs üçün)
              // view "course" dursa course formunu, "teacher" dursa teacher formunu açır
              if (view === "course") {
                openForm("courses");
              } else if (view === "teacher") {
                openForm("teachers");
              }
            }}
          />
        </div>
        <div className="adminMain">
          <div className="adminForm">
            {showAdmForm === "courses" && (
              <FormCourse formClose={formClose} editData={editData} />
            )}
            {showAdmForm === "teachers" && (
              <Formteacher formClose={formClose} editData={editData} />
            )}
          </div>

          <div>
            <Outlet context={{ openForm, setEditData }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
