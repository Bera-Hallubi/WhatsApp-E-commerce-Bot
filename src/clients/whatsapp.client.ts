import { getEnv } from "../config/env";
import { getHttpClient } from "../utils/httpClient";
import { logger } from "../utils/logger";

type WhatsAppTextMessage = {
  messaging_product: "whatsapp";
  to: string;
  type: "text";
  text: { body: string };
};

export class WhatsAppClient {
  private baseUrl: string;
  private token: string;
  private phoneNumberId: string;

  constructor() {
    const env = getEnv();
    this.baseUrl = `https://graph.facebook.com/v19.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
    this.token = env.WHATSAPP_TOKEN;
    this.phoneNumberId = env.WHATSAPP_PHONE_NUMBER_ID;
  }

  async sendTextMessage(to: string, body: string) {
    const payload: WhatsAppTextMessage = {
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body },
    };

    try {
      await getHttpClient().post(this.baseUrl, payload, {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "application/json",
        },
      });
    } catch (e: any) {
      logger.error({ e: e.response?.data || e.message }, "Failed to send WhatsApp message");
      throw e;
    }
  }
}


