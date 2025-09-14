import { createServer } from "http";
import app from "./app";
import { logger } from "./utils/logger";
import { getEnv } from "./config/env";

const env = getEnv();
const port = Number(env.PORT || 3000);

const server = createServer(app);

server.listen(port, () => {
  logger.info({ port, env: env.NODE_ENV }, "Server listening");
});

process.on("uncaughtException", (err) => {
  logger.error({ err }, "Uncaught exception");
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled rejection");
});


