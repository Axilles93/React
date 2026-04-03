import React, { useEffect, useState } from "react";
import { useMYAuth } from "../../../hooks/AuthContext";
import { useParams } from "react-router-dom";
import "../courses/Courses.css";

const CoursesDetail = () => {
  const { courseGetId } = useMYAuth();

  const { id } = useParams();
  const [course, setCourse] = useState(null);
  useEffect(() => {
    const fetchCourseDetail = async () => {
      const data = await courseGetId(id);
      setCourse(data);
    };
    fetchCourseDetail();
  }, [id]);
  // ƏGƏR DATA HƏLƏ GƏLMƏYİBSƏ, BUNU GÖSTƏR:
  if (!course) return <h1>Yüklənir...</h1>;

  console.log(course);
  return (
    <div className="course_detail">
      <h1>{course.name}</h1>

      {course.image ? (
        <img
          src={course.image}
          alt={course.name}
          style={{ width: 320, borderRadius: 12 }}
        />
      ) : (
        <div className="no_img">No image</div>
      )}

      <p>{course.description}</p>

      <small>ID: {course._id || course.id}</small>
    </div>
  );
};
export default CoursesDetail;
