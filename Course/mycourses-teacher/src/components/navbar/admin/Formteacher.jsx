import { useEffect, useState } from "react";
import { useMYAuth } from "../../../hooks/AuthContext";
import "../admin/FormContainer.css";

const initialState = {
  id: null,
  name: "",
  image: "",
  description: "",
};

const Formteacher = ({ formClose, editData }) => {
  const { teacherPost, teacherPut, teacherGetAll } = useMYAuth();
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

  console.log(formData);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editData?.id) {
      console.log(editData?.id);
      await teacherPut(editData?.id, formData);
    } else {
      await teacherPost(formData);
    }

    //sehifeni yenile
    await teacherGetAll();
    //Formu təmizlə
    setformData(initialState);
    // Formu bağla
    formClose();
  };
  console.log(formData);
  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div className="form-container">
      <form className="admin-form" onSubmit={handleSubmit}>
        {/* Adı */}
        <div className="input-group">
          <label>Muellimin Adı</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            required
            onChange={handleChange}
          />
        </div>

        {/* Şəkli */}
        <div className="input-group">
          <label>Şəkili (URL)</label>
          <input
            type="text"
            name="image"
            required
            value={formData.image}
            onChange={handleChange}
          />
        </div>

        {/* Description */}
        <div className="input-group">
          <label>Açıqlama</label>
          <textarea
            name="description"
            rows="4"
            required
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Göndər Düyməsi - Ortada */}
        <div className="form-footer">
          <p onClick={formClose} style={{ cursor: "pointer" }}>
            X
          </p>

          <button type="submit" className="submit-btn">
            {editData ? "Yenilə" : "Elave et"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Formteacher;
