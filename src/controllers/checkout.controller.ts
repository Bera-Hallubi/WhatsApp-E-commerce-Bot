import { Request, Response } from "express";
import { getStripe } from "../clients/stripe.client";
import { OrderService } from "../services/order.service";
import { PrismaClient } from "@prisma/client";
import { getEnv } from "../config/env";

const prisma = new PrismaClient();
const orderService = new OrderService();

export const createCheckoutSession = async (req: Request, res: Response) => {
  const env = getEnv();
  const { userId } = req.body as { userId: string };
  if (!userId) return res.status(400).json({ message: "userId is required" });

  const cart = await prisma.cart.findFirst({ where: { userId }, include: { items: { include: { product: true } } } });
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: cart.items.map((i) => ({
      price_data: {
        currency: i.product.currency,
        product_data: { name: i.product.name, description: i.product.description },
        unit_amount: i.product.priceCents,
      },
      quantity: i.quantity,
    })),
    success_url: `${env.APP_BASE_URL || "http://localhost:3000"}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.APP_BASE_URL || "http://localhost:3000"}/cancel`,
  });

  await orderService.createPendingOrderFromCart(userId, session.id);

  res.json({ id: session.id, url: session.url });
};


