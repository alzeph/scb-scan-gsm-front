import { BASE_URL } from "@domain/models";
import { Api } from "./apiClient";
import type { AxiosResponse, AxiosError, InternalAxiosRequestConfig } from "axios";

const proxy = new Api<string>({
  baseURL: BASE_URL,
  withCredentials: true,
  secure: true
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve();
    }
  });
  failedQueue = [];
};

proxy.instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Si pas d'erreur 401 ou déjà tenté, on rejette directement
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // Si un refresh est déjà en cours, on met en file d'attente
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then(() => proxy.instance(originalRequest))
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // Tentative de refresh du token
      await proxy.api.tokenRefreshCreate();
      
      // Succès : on relance toutes les requêtes en attente
      processQueue();
      
      // On relance la requête originale
      return proxy.instance(originalRequest);
      
    } catch (refreshError) {
      // Échec du refresh : on rejette tout et on déconnecte
      processQueue(refreshError);
      return Promise.reject(refreshError);
      
    } finally {
      isRefreshing = false;
    }
  }
);

export default proxy;