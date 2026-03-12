/**
 * WhatsApp utility functions for PR Fitness
 */

const WHATSAPP_PHONE = '919999999999'; // Replace with actual number

export function getWhatsAppOrderUrl(productName, price) {
  const message = `Hello PR Fitness! 💪\n\nI would like to order:\n*${productName}* - ${price}\n\nPlease let me know the next steps. Thank you!`;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}

export function getWhatsAppContactUrl() {
  const message = `Hello PR Fitness! I have an enquiry about your gym. Please get back to me. Thank you!`;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}

export function getWhatsAppJoinUrl() {
  const message = `Hello PR Fitness! 💪\n\nI'm interested in joining your gym. Could you please share details about:\n• Membership plans & pricing\n• Available timings\n• Facilities offered\n\nThank you!`;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}
