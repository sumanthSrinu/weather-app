// src/api/weatherApi.ts
import axios from "axios";
import { useSelector } from "react-redux";
import { WEATHER_API_KEY } from '@env';


const BASE_URL = "https://api.openweathermap.org/data/2.5";



export const fetchWeather = async (lat: number, lon: number, units: string) => {
  const response = await axios.get(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=${units}`
  );
  return response.data;
};

export const fetchForecast = async (lat: number, lon: number, units: string) => {
  const response = await axios.get(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=${units}`
  );
  return response.data;
};
