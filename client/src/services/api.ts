import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api",
});

api.interceptors.request.use(
  (config) => {
    // Do something before request is sent, e.g., add an auth token
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
api.interceptors.response.use(
  (response) => {
    // Any status code that lies in the range of 2xx causes this function to trigger
    // Do something with response data
    return response;
  },
  (error) => {
    console.log(error);

    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error, e.g., handle global errors
    if (error.response && error.response.status === 401) {
      // Redirect to login page or refresh token
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

export default api;
