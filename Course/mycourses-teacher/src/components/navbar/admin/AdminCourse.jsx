import React, { useEffect, useState } from "react";
import TableMui from "../admin/TableMui";

import "../admin/Admin.css";

import { useMYAuth } from "../../../hooks/AuthContext";
import { Link, useOutletContext } from "react-router-dom";
import { courseDelete } from "../../../api/courseService";

const AdminCourse = () => {
  const { getCourseAll, courses, courseGetId } = useMYAuth();

  const { openForm, setEditData } = useOutletContext();

  const col = ["Id", "Name", "Şəkil", "description", "edit", "delete"];
  useEffect(() => {
    getCourseAll();
  }, []);

  useEffect(() => {
    console.log(courses);
  }, [courses]);

  const handleDeleteCourse = async (id) => {
    console.log("basildi");
    await courseDelete(id);
    await getCourseAll();
  };

  const handleEditCourse = async (id) => {
    const data = await courseGetId(id); // 1. Məlumat gəlir
    if (data) {
      setEditData(data); // 2. State-ə yazılır
      openForm("courses"); // 3. Form açılır və FormCourse-dakı useEffect işə düşür
    }
  };

  return (
    <div>
      <TableMui
        columns={col}
        rows={courses}
        handleDelete={handleDeleteCourse}
        handleEdit={handleEditCourse}
      />
      <div className="courses_cards">
        {courses?.length > 0 ? (
          courses?.map((course) => (
            <Link to={`/courses/${course.id || course._id}`}>
              <div className="courses_card" key={course.id || course._id}>
                <p>12 ay, həftədə 3 gün</p>

                <div className="courses_card_img">
                  {course.image ? (
                    <img src={course.image} alt={course.name} />
                  ) : (
                    <div className="no_img">No image</div>
                  )}
                </div>

                <h2>{course.name}</h2>
                <p>{course.description}</p>
              </div>
            </Link>
          ))
        ) : (
          <p>Yüklənir və ya kurs tapılmadı...</p>
        )}
      </div>
    </div>
  );
};

export default AdminCourse;
