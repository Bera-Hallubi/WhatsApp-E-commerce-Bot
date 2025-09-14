import { Router } from "express";
import { getEnv } from "../config/env";
import { logger } from "../utils/logger";
import { handleWhatsAppMessage } from "../controllers/webhook.controller";

export const webhookRouter = Router();

// Verification endpoint for WhatsApp
webhookRouter.get("/whatsapp", (req, res) => {
  const env = getEnv();
  const mode = req.query["hub.mode"]; // Meta's params
  const token = req.query["hub.verify_token"]; 
  const challenge = req.query["hub.challenge"]; 

  if (mode === "subscribe" && token === env.WHATSAPP_VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Receiver endpoint for WhatsApp messages
webhookRouter.post("/whatsapp", handleWhatsAppMessage);


