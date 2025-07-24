import axios from "axios";
import { apiUrl } from "../utils/constants";

const axiosInstance = axios.create({
    baseURL: apiUrl
});

export default axiosInstance;