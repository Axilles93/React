import { useEffect, useState } from "react";
import "../admin/FormContainer.css";
import { useMYAuth } from "../../../hooks/AuthContext";
const initialState = {
  id: null,
  name: "",
  image: "",
  description: "",
};
const FormCourse = ({ formClose, editData }) => {
  const { coursePost, getCourseAll, coursePut } = useMYAuth();
  // Formun state-i
  const [formData, setformData] = useState(initialState);

  // useEffect ilə editData gəlib-gəlmədiyini yoxlayırıq
  useEffect(() => {
    if (editData) {
      console.log("Edit data:", editData);
      setformData(editData); // Edit məlumatını formaya əlavə edin
    } else {
      setformData(initialState); // Boş halda olarsa, formu sıfırlayın
    }
  }, [editData]);

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editData?.id) {
      console.log(editData?.id);
      await coursePut(editData?.id, formData);
    } else {
      await coursePost(formData);
    }

    //sehifeni yenile
    await getCourseAll();
    //Formu təmizlə
    setformData(initialState);
    // Formu bağla
    formClose();
  };
  console.log(formData);

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="admin-form">
        {/* Adı */}
        <div className="input-group">
          <label>Kursun Adı</label>
          <input
            type="text"
            name="name"
            required
            onChange={handleChange}
            value={formData.name}
          />
        </div>

        {/* Şəkli */}
        <div className="input-group">
          <label>Şəkil (URL)</label>
          <input
            type="text"
            name="image"
            required
            onChange={handleChange}
            value={formData.image}
          />
        </div>

        {/* Description */}
        <div className="input-group">
          <label>Açıqlama</label>
          <textarea
            name="description"
            rows="4"
            required
            onChange={handleChange}
            value={formData.description}
          ></textarea>
        </div>

        {/* Göndər Düyməsi - Ortada */}
        <div className="form-footer">
          <p onClick={formClose} style={{ cursor: "pointer" }}>
            X
          </p>

          <button type="submit" className="submit-btn">
            {editData ? "Yenile" : "Əlavə et "}
          </button>
        </div>
      </form>
    </div>
  );
};
export default FormCourse;
