import express from "express";
import "express-async-errors";
import cors from "cors";
import helmet from "helmet";
import { json, urlencoded } from "express";
import { errorHandler, notFound } from "./middlewares/errorMiddleware";
import { routes } from "./routes";
import path from "path";

const app = express();

app.use(helmet());
app.use(cors());
app.use(urlencoded({ extended: true }));
app.use(json({ limit: "1mb" }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

app.use(routes);

app.use(notFound);
app.use(errorHandler);

export default app;


