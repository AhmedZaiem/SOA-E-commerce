import axios from "axios";
import { API_BASE } from "../utils/constants";
const URL = `${API_BASE}/users`;

export const getAllUsers = async () => {
  // return axios.get(URL);
};

export const getUserById = async (id) => {
  // return axios.get(`${URL}/${id}`);
};

export const updateUser = async (id, data) => {
  // return axios.put(`${URL}/${id}`, data);
};

export const deleteUser = async (id) => {
  // return axios.delete(`${URL}/${id}`);
};
