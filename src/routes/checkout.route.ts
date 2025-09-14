import { Router } from "express";
import { createCheckoutSession } from "../controllers/checkout.controller";

export const checkoutRouter = Router();

checkoutRouter.post("/session", createCheckoutSession);


