import React from "react";
import TextMain from "./Section_text/TextMain";
import Exam from "./Section_exam/Exam";
import Cards from "./Section_exam/Cards/Cards";
import Form from "./Form/Form";
import { useState } from "react";

const Main = () => {
  //Hazırda hansı elementin edit olunduğunu saxlayır.Edit yoxdursa = null.
  const [editItem, setEditItem] = useState(null);
  const [hasPopUp, setHasPopUp] = useState(false);
  //Ekranda görünən bütün kartların məlumatı burada saxlanır.
  const [courses, setCourses] = useState([
    {
      id: 1,
      examImg:
        "https://t3.ftcdn.net/jpg/05/30/96/80/360_F_530968025_iIinNsvIBHSPIj3x0PPWMKpOUfcKw4Nt.jpg",
      titleInput: "Sheyx",
      description: "riayyat ziyyat fenni",
    },
    {
      id: 2,
      examImg: "https://azinfo.net/uploads/image/large/204659",
      titleInput: "tarix",
      description: "tarix ziyyat fenni",
    },
  ]);
  //Yenilənmiş kursu “prev” array-ə əlavə edir.Popup-u bağla
  const handleCreateSubmit = (newObj) => {
    setCourses((prev) => [...prev, newObj]);
    setHasPopUp(false);
  };

  //Verilmiş id-li card-ı siyahıdan çıxarır.Filter → ID uyğun gəlməyənləri saxlayır.
  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((item) => item.id !== id));
  };

  //pop ac funksiyasi
  const popUpOpen = () => {
    setHasPopUp(true);
  };

  //edit funsksiyasi
  // bele de yaza bilerik
  //prev.map((item) => {
  //   if (item.id === ubtadeObj.id) {
  //     return ubtadeObj;
  //   } else {
  //     return item;
  //   }
  // });

  //map ilə bütün card-ları dövr edir.
  //Əgər id uyğun gəlirsə → həmin item-i yeni obyektlə əvəz edir.
  //Qalanları olduğu kimi saxlayır.
  //Edit rejimini sıfırlayır və popup-u bağlayır.
  const handleEditSubmit = (ubtadeObj) => {
    setCourses(
      (prev) =>
        prev.map((item) => (item.id === ubtadeObj.id ? ubtadeObj : item))
      //Axtardığım id tapılsa → onu yeniləyirəm , Tapılmasa → olduğu kimi saxlayıram
    );

    //Edit rejimini söndürür.
    setEditItem(null);
    setHasPopUp(false);
  };

  //edit popup acmaq ucun
  const openEdit = (item) => {
    setEditItem(item);
    setHasPopUp(true);
  };

  //cancel funksiyasini yarat
  const handleCancel = () => {
    setHasPopUp(false);
    setEditItem(null); // edit rejimini sıfırla
  };

  return (
    <>
      <TextMain />
      <Exam />

      <Cards
        popUpOpenKlik={popUpOpen}
        data={courses}
        onDelete={handleDelete}
        onEdit={openEdit}
      />
      {hasPopUp && (
        <Form
          onSubmitForm={editItem ? handleEditSubmit : handleCreateSubmit}
          editData={editItem}
          onCancel={handleCancel} //  yeni cancel props
        />
      )}
    </>
  );
};

export default Main;
