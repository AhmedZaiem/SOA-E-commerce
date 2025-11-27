import axios from "axios";
import { API_BASE } from "../utils/constants";
const URL = `${API_BASE}/auth`;

export const loginUser = async (credentials) => {
  return axios.post(`${URL}/login`, credentials);
};

export const registerUser = async (data) => {
   return axios.post(`${URL}/register`, data);
};
