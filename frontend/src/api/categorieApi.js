import axios from "axios";
import { API_BASE } from "../utils/constants";
const URL = `${API_BASE}/categories`;

export const getAllCategories = async () => {
  // return axios.get(URL);
};

export const getCategoryById = async (id) => {
  // return axios.get(`${URL}/${id}`);
};

export const createCategory = async (data) => {
  // return axios.post(URL, data);
};

export const updateCategory = async (id, data) => {
  // return axios.put(`${URL}/${id}`, data);
};

export const deleteCategory = async (id) => {
  // return axios.delete(`${URL}/${id}`);
};
