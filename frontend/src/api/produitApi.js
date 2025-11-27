import axios from "axios";
import { API_BASE } from "../utils/constants";
const URL = `${API_BASE}/products`;

export const getAllProduits = async () => {
  return axios.get(URL);
};

export const getProduitById = async (id) => {
  return axios.get(`${URL}/${id}`);
};

export const createProduit = async (data) => {
  return axios.post(URL, data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const updateProduit = async (id, data) => {
  return axios.put(`${URL}/${id}`, data);
};

export const deleteProduit = async (id) => {
  return axios.delete(`${URL}/${id}`);
};
