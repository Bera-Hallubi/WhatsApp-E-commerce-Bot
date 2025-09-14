import { Request, Response } from "express";
import { WhatsAppClient } from "../clients/whatsapp.client";
import { logger } from "../utils/logger";

const wa = new WhatsAppClient();

export const verifyWhatsApp = (req: Request, res: Response) => {
  // Handled in route for simplicity; keep here for symmetry if needed later
  res.sendStatus(200);
};

export const handleWhatsAppMessage = async (req: Request, res: Response) => {
  try {
    const body = req.body as any;
    res.sendStatus(200);

    const entry = body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const message = changes?.value?.messages?.[0];
    const from = message?.from; // phone number
    const text = message?.text?.body?.trim();

    if (!from || !text) return;

    // Log the message for testing
    logger.info({ from, text }, "Received WhatsApp message");

    // Minimal intent parsing
    if (/help|support/i.test(text)) {
      logger.info("Sending support message");
      await wa.sendTextMessage(from, "Support: Reply with your issue. An agent will contact you shortly.");
      return;
    }

    if (/catalog|shop|menu/i.test(text)) {
      logger.info("Sending catalog message");
      await wa.sendTextMessage(from, "Welcome to the shop! Reply 'list' to see products or 'cart' to view cart.");
      return;
    }

    if (/^hi$|^hello$|^hey$/i.test(text)) {
      logger.info("Sending welcome message");
      await wa.sendTextMessage(from, "Hi! Type 'catalog' to browse, 'cart' to view cart, or 'support' for help.");
      return;
    }

    // Default fallback
    logger.info("Sending fallback message");
    await wa.sendTextMessage(from, "Sorry, I didn't understand. Try 'catalog', 'cart', or 'support'.");
  } catch (e) {
    logger.error({ e }, "Error handling WhatsApp message");
  }
};


