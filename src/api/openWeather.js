import axios from 'axios';

const BASE = 'https://api.openweathermap.org/data/2.5';
const API_KEY = 'a71a82b5de878c26ed4b907366d3c560'; // tumhari actual key

export const getCurrentWeatherByCoords = async (lat, lon) => {
  const url = `${BASE}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  const res = await axios.get(url);
  return res.data;
};

export const getCurrentWeatherByCity = async (city) => {
  const trimmedCity = city.trim();
  const url = `${BASE}/weather?q=${encodeURIComponent(trimmedCity)}&units=metric&appid=${API_KEY}`;
  const res = await axios.get(url);
  return res.data;
};

export const get5DayForecastByCoords = async (lat, lon) => {
  const url = `${BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  const res = await axios.get(url);
  return res.data;
};

export const get5DayForecastByCity = async (city) => {
  const trimmedCity = city.trim();
  const url = `${BASE}/forecast?q=${encodeURIComponent(trimmedCity)}&units=metric&appid=${API_KEY}`;
  const res = await axios.get(url);
  return res.data;
};
