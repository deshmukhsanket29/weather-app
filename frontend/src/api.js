const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const getWeather = async (city) => {
  const res = await fetch(`${BASE_URL}/weather/${city}`);
  return res.json();
};