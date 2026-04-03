import React from "react";
import "../Form/Form.css";
import { useState } from "react";
import Button from "../../../Button/Button";
function Form({ onSubmitForm, editData, onCancel }) {
  const [examImg, setExamImg] = useState(editData ? editData.examImg : "");
  const [titleInput, setTitleInput] = useState(
    editData ? editData.titleInput : ""
  );
  const [description, setDescription] = useState(
    editData ? editData.description : ""
  );
  function handleSubmit(e) {
    e.preventDefault();
    console.log(examImg, titleInput, description);

    const newObj = {
      id: editData ? editData.id : Date.now(), //edit varsa editdataid yoxdusrsa yeni id yarat
      examImg,
      titleInput,
      description,
    };
    console.log(newObj);
    onSubmitForm(newObj);
  }
  return (
    <div className="formCard">
      <div className="bg">
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="examImg">Sekil</label>
            <input
              type="text"
              id="examImg"
              name="examImg"
              onChange={(e) => setExamImg(e.target.value)}
              placeholder="url"
            />
          </div>
          <div>
            <label htmlFor="titleInput">Title</label>
            <input
              type="text"
              id="titleInput"
              onChange={(e) => setTitleInput(e.target.value)}
              name="titleInput"
              placeholder="Title"
            />
          </div>
          <div>
            <label htmlFor="description">Describe</label>
            <input
              type="text"
              id="description"
              onChange={(e) => setDescription(e.target.value)}
              name="description"
            />
          </div>
          <button type="submit">+Yeni Exam</button>
          <Button handleClick={onCancel} content={"X"} />
        </form>
      </div>
    </div>
  );
}

export default Form;
