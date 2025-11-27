import axios from "axios";
import { API_BASE } from "../utils/constants";
const URL = `${API_BASE}/auth/users`;

export const getAllUsers = async () => {
  const res = await axios.get(URL);
  return res.data;
};

export const getUserById = async (id) => {
  return axios.get(`${URL}/${id}`);
};


export const deleteUser = async (id) => {
  return axios.delete(`${URL}/${id}`);
};

export const blockUser = async (id) => {
  return axios.put(`${URL}/${id}/block`)
}

export const unblockUser = async (id) => {
  return axios.put(`${URL}/${id}/unblock`)
}
