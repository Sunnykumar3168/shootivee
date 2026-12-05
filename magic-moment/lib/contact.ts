export const WHATSAPP_NUMBER = "919353722645";
export const CALL_NUMBER = "+919481344063";
export const CALL_DISPLAY = "+91 94813 44063";

/**
 * Professional pre-filled template for WhatsApp booking and inquiries
 */
export function getWhatsAppBookingUrl(details?: {
  package?: string;
  service?: string;
  reelTitle?: string;
}) {
  let message = "Hi Shootive Team! 🎬\n\nI would like to book a shoot with you.\n\nHere are my details:\n• Shoot Type / Event:\n• Preferred Date:\n• Location / City:\n";

  if (details?.package) {
    message += `• Selected Package: ${details.package}\n`;
  } else if (details?.service) {
    message += `• Interested Service: ${details.service}\n`;
  } else if (details?.reelTitle) {
    message += `• Reel Reference: ${details.reelTitle}\n`;
  }

  message += "\nPlease let me know your availability and next steps. Thank you!";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getCallUrl() {
  return `tel:${CALL_NUMBER}`;
}
