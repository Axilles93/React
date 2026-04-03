import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useMYAuth } from "../../../hooks/AuthContext";

const TeachersDetail = () => {
  const { id } = useParams();
  const { getTeachersId } = useMYAuth();
  const [teacher, setTeacher] = useState(null);
  useEffect(() => {
    const fetchTeacherDetail = async () => {
      const data = await getTeachersId(id);
      setTeacher(data);
    };
    fetchTeacherDetail();
  }, [id]);
  // ƏGƏR DATA HƏLƏ GƏLMƏYİBSƏ, BUNU GÖSTƏR:
  if (!teacher) return <h1>Yüklənir...</h1>;
  return (
    <div className="course_detail">
      <h1>{teacher.name}</h1>

      {teacher.image ? (
        <img
          src={teacher.image}
          alt={teacher.name}
          style={{ width: 320, borderRadius: 12 }}
        />
      ) : (
        <div className="no_img">No image</div>
      )}

      <p>{teacher.description}</p>

      <small>ID: {teacher._id || teacher.id}</small>
    </div>
  );
};

export default TeachersDetail;
