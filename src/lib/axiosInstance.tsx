import axios from "axios";
import {
  getAccessToken,
  logoutUser,
} from "../services/auth.mutate.service";
import envConfig from "../config/envConfig";

const axiosInstance = axios.create({
  baseURL: envConfig.baseAPI,
});

axiosInstance.interceptors.request.use(
  async function (config) {
    const accessToken = await getAccessToken();
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);
// When the password was changed on another device the server rejects this
// device's old token. Clear the login cookies so the user is asked to log in.
axiosInstance.interceptors.response.use(
  (response) => response,
  async function (error) {
    const status = error?.response?.status;
    const message: string = error?.response?.data?.message || "";
    if (status === 401 && message.includes("password was changed")) {
      await logoutUser();
    }
    return Promise.reject(error);
  }
);
// TODO : If access token failed using refresh token again generate the access token

export default axiosInstance;
