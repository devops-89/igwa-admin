import axios, { InternalAxiosRequestConfig } from "axios";
import Cookies from "js-cookie";
import { serverConstants } from "./serverConstant";

const createPublicApi = (baseURL: string) =>
  axios.create({ baseURL, withCredentials: true });

const createSecuredApi = (baseURL: string) => {
  const instance = axios.create({ baseURL, withCredentials: true });
  instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    if (typeof window !== "undefined") {
      const token = Cookies.get("token");
      if (token) {
        config.headers["x-csrf-token"] = token;
      }
    }
    return config;
  });
  return instance;
};

const authAPI = createPublicApi(serverConstants.authAPIUrl);
const userSecuredAPI=createSecuredApi(serverConstants.userAPIUrl);
const userChatSecuredAPI=createSecuredApi(serverConstants.chatPythonUrl)

export { authAPI,userSecuredAPI,userChatSecuredAPI };
