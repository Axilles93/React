import axios from "axios";

const PostDataGenis = async () => {
  const userData = {
    name: "John Doe",
    email: "johndoe@example.com",
  };

  const headers = {
    "Content-Type": "application/json", // Məzmun tipi
    Authorization: "Bearer yourTokenHere", // Token və ya digər başlıqlar
  };

  try {
    const response = await axios.post(
      "https://api.example.com/users",
      userData,
      { headers }
    );
    console.log("Response:", response.data);
  } catch (error) {
    console.error("Error posting data:", error);
  }
};
export default PostDataGenis;
