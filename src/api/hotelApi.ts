import axios from "axios";

// You can configure a base URL for easy reuse
const api = axios.create({
  baseURL: "http://localhost:8080/api/hotels",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchHotelsByCity = async (city: string) => {
    
  const response = await api.get(`/city/${city}`, {
    
  });
  return response.data;
};

export const fetchHotelsByCityAndName = async (city: string, name: string) => {
  const response = await api.get("/search", {
    params: { city, name },
  });
  return response.data;
};