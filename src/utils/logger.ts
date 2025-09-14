import pino from "pino";
import pretty from "pino-pretty";
import { getEnv } from "../config/env";

const env = getEnv();

const stream = env.NODE_ENV === "development" ? pretty({ translateTime: true, colorize: true }) : undefined;

export const logger = pino(
  {
    level: process.env.LOG_LEVEL || (env.NODE_ENV === "development" ? "debug" : "info"),
  },
  stream as any
);


