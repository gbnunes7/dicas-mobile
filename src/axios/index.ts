import axios from "axios";

const axiosInstance = axios.create({
      baseURL: "http://192.168.1.64:3333/api/v1",
    // baseURL: "https://telecharger-tries-bleeding-systematic.trycloudflare.com/api/v1"
});

export default axiosInstance;