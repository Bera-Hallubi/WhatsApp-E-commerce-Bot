import axios, { AxiosInstance } from "axios";
import { getEnv } from "../config/env";

let client: AxiosInstance | null = null;

export const getHttpClient = (): AxiosInstance => {
  if (client) return client;
  client = axios.create({
    timeout: 10000,
  });
  return client;
};


