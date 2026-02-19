import axios from "axios";
import { getBackendUrl } from "./utils";

export const axiosAuth = axios.create({
  baseURL: getBackendUrl(),
  timeout: 10000,
});

axiosAuth.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

let isRefreshing: boolean = false;

axiosAuth.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    const originalRequest = error.config;

    if (
      error.response?.status === 403 &&
      !originalRequest._retry &&
      !isRefreshing
    ) {
      isRefreshing = true;
      originalRequest._retry = true;

      try {
        const response = await axios.post(
          process.env.NEXT_PUBLIC_BACKEND_URL + "/auth/refresh",
          {
            refreshToken: localStorage.getItem("refreshToken"),
          },
        );

        if (response.status === 200) {
          const accessToken = response.data.accessToken;
          const refreshToken = response.data.refreshToken;
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          isRefreshing = false;
          return axiosAuth(originalRequest);
        }
      } catch (refreshError) {
        localStorage.clear();
        isRefreshing = false;
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
