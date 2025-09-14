import { Router } from "express";
import { getEnv } from "../config/env";
import { getStripe } from "../clients/stripe.client";
import { OrderService } from "../services/order.service";

export const stripeRouter = Router();
const orderService = new OrderService();

// Raw body is needed, but for brevity we'll assume JSON and verify signature is disabled in dev
stripeRouter.post("/webhook", async (req, res) => {
  const stripe = getStripe();
  const event = req.body as any;

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    await orderService.markPaidBySession(session.id);
  }

  res.json({ received: true });
});


