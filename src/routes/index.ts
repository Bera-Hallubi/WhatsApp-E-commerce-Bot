import { Router } from "express";
import { apiRouter } from "./api.route";
import { healthRouter } from "./health.route";
import { webhookRouter } from "./webhook.route";
import { checkoutRouter } from "./checkout.route";
import { stripeRouter } from "./stripe.route";

export const routes = Router();

routes.use("/", apiRouter);
routes.use("/health", healthRouter);
routes.use("/webhook", webhookRouter);
routes.use("/checkout", checkoutRouter);
routes.use("/stripe", stripeRouter);


