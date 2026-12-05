import { siteSettings } from "@/config/site";

/**
 * Contact details for the /ecommerce-dokan landing page. The original read
 * `phone` and `whatsapp_url` from site settings and stripped the WhatsApp value
 * down to digits for `wa.me` links (falling back to the phone number).
 */
export const dokanPhone = siteSettings.phone;
export const dokanWhatsAppNumber = (siteSettings.whatsappUrl || siteSettings.phone).replace(/[^0-9]/g, "");

/** Default pre-filled WhatsApp message. */
export const DOKAN_DEFAULT_MESSAGE = "আসসালামু আলাইকুম! আমি ই-কমার্স দোকান ওয়েবসাইট সম্পর্কে জানতে চাই।";

/** Builds a `wa.me` link with a pre-filled (URL-encoded) message. */
export function whatsappLink(message: string = DOKAN_DEFAULT_MESSAGE): string {
  return `https://wa.me/${dokanWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export const dokanTelLink = `tel:${dokanPhone}`;
