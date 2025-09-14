import { Request, Response, NextFunction } from "express";
import { logger } from "../utils/logger";

export const notFound = (req: Request, res: Response, _next: NextFunction) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  logger.error({ err }, "Unhandled error");
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Internal server error" });
};


