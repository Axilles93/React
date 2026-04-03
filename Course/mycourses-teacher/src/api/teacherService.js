import MyApp from "./axios";

export const teacherDelete = async (id) => {
  try {
    const res = await MyApp.delete(`/teachers/${id}`);
    return res.data;
  } catch (error) {
    console.error("Teacher silinərkən xəta baş verdi:", error);
  }
};
