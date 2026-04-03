import api from "./axiosInstance"; // API instansiyasını import edirik

// Avtomobillərlə əlaqəli API sorğuları üçün xidmət
const AutoService = {
  // Bütün avtomobilləri gətirmək
  getAllCars: async () => {
    try {
      const response = await api.get("/cars"); // "/cars" endpointindən məlumat alırıq
      return response.data; // Data geri qaytarılır
    } catch (error) {
      console.error("Error getting cars:", error);
      throw new Error("Failed to fetch cars, please try again later."); // Daha açıqlayıcı səhv mesajı
    }
  },

  // Müəyyən bir avtomobili ID ilə tapmaq
  getCarById: async (id) => {
    try {
      const response = await api.get(`/cars/${id}`); // Müəyyən ID ilə sorğu göndəririk
      return response.data;
    } catch (error) {
      console.error(`Error getting car with ID ${id}:`, error);
      throw new Error(`Failed to fetch car with ID ${id}.`); // Xüsusi ID ilə səhv mesajı
    }
  },

  // Yeni avtomobil əlavə etmək
  addCar: async (carData) => {
    try {
      const response = await api.post("/cars", carData); // Yeni avtomobili əlavə edirik
      return response.data;
    } catch (error) {
      console.error("Error adding car:", error);
      throw new Error("Failed to add new car. Please check the car details.");
    }
  },

  // Avtomobilin məlumatlarını yeniləmək
  updateCar: async (id, carData) => {
    try {
      const response = await api.put(`/cars/${id}`, carData); // Avtomobili yeniləyirik
      return response.data;
    } catch (error) {
      console.error(`Error updating car with ID ${id}:`, error);
      throw new Error(`Failed to update car with ID ${id}.`);
    }
  },

  // Avtomobili silmək
  deleteCar: async (id) => {
    try {
      const response = await api.delete(`/cars/${id}`); // Avtomobili silirik
      return response.data;
    } catch (error) {
      console.error(`Error deleting car with ID ${id}:`, error);
      throw new Error(`Failed to delete car with ID ${id}.`);
    }
  },
};

export default AutoService;
