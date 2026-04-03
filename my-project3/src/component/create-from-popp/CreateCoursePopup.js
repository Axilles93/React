import React from "react";
import "../create-from-popp/CreateCoursePopup.css";
const CreateCoursePopup = (props) => {
  function handleSubmit(e) {
    e.preventDefault();
    //formun butun melumatlari ela alir
    const formData = new FormData(e.target);
    console.log(formData.get("title"));
    props.handleCreateSubmit(formData);
  }

  return (
    <div className="formPopUp">
      <div className="bg"></div>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="imgUrl">Image Url</label>
          <input
            type="text"
            name="imgUrl"
            placeholder="Seklinin linki"
            id="imgUrl"
          />
        </div>
        <div>
          <label htmlFor="title">Title</label>
          <input type="text" name="title" placeholder="Adi" id="title" />
        </div>
        <div>
          <label htmlFor="description">Image Url</label>
          <textarea
            name="description"
            placeholder="Haqqinda yaz "
            id="description"
            rows={6}
          />
        </div>
        <button type="submit">Elave et</button>
      </form>
    </div>
  );
};

export default CreateCoursePopup;
