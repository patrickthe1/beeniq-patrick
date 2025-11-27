import axios from 'axios';

const API_URL = 'http://localhost:5000/api/films';

export const getFilms = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getFilm = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createFilm = async (filmData) => {
  const response = await axios.post(API_URL, filmData);
  return response.data;
};

export const updateFilm = async (id, filmData) => {
  const response = await axios.put(`${API_URL}/${id}`, filmData);
  return response.data;
};

export const deleteFilm = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
