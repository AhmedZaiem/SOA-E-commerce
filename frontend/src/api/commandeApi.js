import axios from "axios";
import { API_BASE } from "../utils/constants";
const URL = `${API_BASE}/commandes`;

export const getAllCommandes = async () => {
  return axios.get(URL);
};

export const getCommandeById = async (id) => {
  // return axios.get(`${URL}/${id}`);
};

export const createCommande = async (data) => {
   return axios.post(`${URL}/create`, data);
};


