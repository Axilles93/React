import { Link, useSearchParams } from "react-router-dom";
import { useMYAuth } from "../../../hooks/AuthContext";
import Button from "../../../reausable/Button";
import "../courses/Courses.css";

import { useEffect, useState } from "react";
import BasicPaginationMy from "../admin/BasicPaginationMy";
import Loading from "../../mui/Loading";

const Courses = () => {
  const { courses, getCoursePage } = useMYAuth();
  const [seachParam, setSearchParam] = useSearchParams();
  const pageFromUrl = Number(seachParam.get("page") || 1);
  console.log(pageFromUrl);
  const [currentPage, setCurrentPage] = useState(pageFromUrl);
  const [countTotal, setCountTotal] = useState(1);

  useEffect(() => {
    const fetchKurs = async () => {
      const total = await getCoursePage(currentPage);
      console.log(total);
      setCountTotal(total);
    };
    fetchKurs();
  }, [currentPage]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    setSearchParam({ page: value }); // URL-də ?page=2 olacaq
  };

  return (
    <>
      <div className="courses">
        <h1>Hansı sahəni öyrənmək</h1>
        <span>ən böyük arzundur?</span>

        <div className="courses_cards">
          {courses?.length > 0 ? (
            courses.map((course) => (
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
            <h2>Melumat tapilmadi....</h2>
          )}
        </div>
        {/* Yalnız cəmi səhifə sayı 1-dən çoxdursa və kurslarin siyahısı boş deyilsə göstər */}
        {countTotal > 1 && courses?.length > 0 && (
          <BasicPaginationMy
            page={currentPage}
            count={countTotal}
            onChange={handlePageChange}
          />
        )}
      </div>
    </>
  );
};

export default Courses;
