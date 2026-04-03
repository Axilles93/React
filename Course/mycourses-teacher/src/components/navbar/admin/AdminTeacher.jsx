import React, { useEffect, useState } from "react";

import { Link, useOutletContext } from "react-router-dom";
import { useMYAuth } from "../../../hooks/AuthContext";
import TableMui from "../admin/TableMui";

import "../admin/Admin.css";
import { teacherDelete } from "../../../api/courseService";

const AdminTeacher = () => {
  const { teacherGetAll, teachers, getTeachersId } = useMYAuth();
  const { openForm, setEditData } = useOutletContext();

  const col = ["ID", "Şəkil", "Ad", "edit", "sil"];

  useEffect(() => {
    teacherGetAll();
  }, []);

  useEffect(() => {
    console.log(teachers);
  }, [teachers]);

  const handleDeleteTeacher = async (id) => {
    console.log("basildi");
    await teacherDelete(id);
    await teacherGetAll();
  };

  const handleEditTeacher = async (id) => {
    const data = await getTeachersId(id); // 1. Məlumat gəlir
    if (data) {
      setEditData(data); // 2. State-ə yazılır
      openForm("teachers"); // 3. Form açılır və FormCourse-dakı useEffect işə düşür
    }
  };
  return (
    <div>
      <div className="adminTable">
        <TableMui
          rows={teachers}
          columns={col}
          handleDelete={handleDeleteTeacher}
          handleEdit={handleEditTeacher}
        />
      </div>
      <div className="teachers_cards">
        {teachers?.length > 0 ? (
          teachers?.map((teacher) => (
            <Link
              key={teacher.id}
              to={`/teachers/${teacher.id || teacher._id}`}
            >
              <div className="teachers_card" key={teacher.id || teacher._id}>
                <div className="teachers_card_img">
                  <img src={teacher.image} alt={teacher.name} />
                </div>

                <h2>{teacher.name}</h2>
                <p className="card_text">{teacher.description}</p>
              </div>
            </Link>
          ))
        ) : (
          <h1>Teacherler yuklenir </h1>
        )}
      </div>
    </div>
  );
};

export default AdminTeacher;
