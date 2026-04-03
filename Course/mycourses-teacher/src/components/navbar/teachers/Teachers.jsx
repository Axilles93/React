import React, { useEffect, useState } from "react";

import "../teachers/Teachers.css";

import { useMYAuth } from "../../../hooks/AuthContext";
import { Link, useSearchParams } from "react-router-dom";

import BasicPaginationMy from "../admin/BasicPaginationMy";
import Loading from "../../mui/Loading";
import NotFound from "../../mui/NotFound";

const Teachers = () => {
  const { teachers, getTeacherPage } = useMYAuth();
  const [seachParam, setSearchParam] = useSearchParams();
  const pageFromUrl = Number(seachParam.get("page") || 1);

  const [currentPage, setCurrentPage] = useState(pageFromUrl);
  const [countTotal, setCountTotal] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeacher = async () => {
      setLoading(true);
      setError(null);
      try {
        const total = await getTeacherPage(currentPage);
        // Əgər gələn data boşdursa, bunu 404 kimi qəbul edə bilərik
        if (!total || total.length === 0) {
          setError(404);
        }
        console.log(total);
        setCountTotal(total);
      } catch (error) {
        const status = error.response?.status;
        setError(status);
      } finally {
        setLoading(false);
      }
    };
    fetchTeacher();
  }, [currentPage]);

  if (loading) {
    return <Loading />;
  }

  // 2. Əgər 404 xətası varsa və ya heç müəllim tapılmayıbsa
  if (error === 404 || teachers?.length === 0) {
    return <NotFound />;
  }
  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    setSearchParam({ page: value });
  };
  return (
    <div className="teachers">
      <h4>Hansı müəllimlər sənə</h4>
      <h4>arzuladığın təhsili verəcək?</h4>
      <div className="teachers_cards">
        {teachers?.length > 0 ? (
          teachers.map((teacher) => (
            <Link to={`/teachers/${teacher.id || teacher._id}`}>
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
          <h2>Melumat yoxdur...</h2>
        )}
      </div>
      {/* Yalnız cəmi səhifə sayı 1-dən çoxdursa və müəllim siyahısı boş deyilsə göstər */}
      {countTotal > 1 && teachers?.length > 0 && (
        <BasicPaginationMy
          page={currentPage}
          count={countTotal}
          onChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default Teachers;
