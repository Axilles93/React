import { useState } from "react";
import "./App.css";
import CreateCoursePopup from "./component/create-from-popp/CreateCoursePopup";
import Header from "./Header";
import Main from "./Main";

function App() {
  //hasPopUp = popup açılıb-açılmaması
  // //əvvəlcə false → popup bağlıdı
  //kursların siyahısı

  const [hasPopUp, setHasPopUp] = useState(false);
  const [courses, setCourses] = useState([
    // {
    //   imgUrl:
    //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcQfg3qt0SVDpBXNnhwMbfSGu-ftHPMTyDUA&s",
    //   title: "Course1",
    //   description: "Riyazi elmlerve basqalari",
    // },
    // {
    //   imgUrl:
    //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQuU6m7jPRrh1bwj-Ql2D1MXnp-JsDAjz4OA&s",
    //   title: "Course12",
    //   description: "cograyifaya elmlerve basqalari",
    // },
    // {
    //   imgUrl:
    //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZXDJv88dPtFmS6ssi1F5YK4HNCReM_U8JJQ&s",
    //   title: "Course3",
    //   description: "tarix elmlerve basqalari",
    // },
  ]);

  //✅ Header-dən düymə klik olunanda popup açılır.
  const createNewCourse = () => {
    setHasPopUp(true);
  };

  /*Bu nə edir?
Formadan gələn dəyərləri oxuyur
Yeni kurs obyekt yaradır
Köhnə kursların sonuna əlavə edir
✅ Popup-u bağlayır*/
  const handleSubmitForm = (formData) => {
    const newCourse = {
      imgUrl: formData.get("imgUrl"),
      title: formData.get("title"),
      description: formData.get("description"),
    };
    setCourses((prev) => [...prev, newCourse]);
    setHasPopUp(false); // ✅ popup bağlanır
  };
  return (
    <>
      <Header handleCreateClick={createNewCourse} />
      <Main data={courses} />
      {hasPopUp && <CreateCoursePopup handleCreateSubmit={handleSubmitForm} />}
    </>
  );
}

export default App;
