import Stripe from "stripe";
import { getEnv } from "../config/env";

let stripe: Stripe | null = null;

export const getStripe = (): Stripe => {
  if (stripe) return stripe;
  const env = getEnv();
  stripe = new Stripe(env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-08-27.basil",
  });
  return stripe;
};


