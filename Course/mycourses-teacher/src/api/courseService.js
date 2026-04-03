import MyApp from "./axios";
//kurs delete
export const courseDelete = async (id) => {
  try {
    const res = await MyApp.delete(`/courses/${id}`);
    return res.data;
  } catch (error) {
    console.error("Kurs  silinərkən xəta baş verdi:", error);
  }
};
export const teacherDelete = async (id) => {
  try {
    const res = await MyApp.delete(`/teachers/${id}`);
    return res.data;
  } catch (error) {
    console.error("teacher  silinərkən xəta baş verdi:", error);
  }
};
