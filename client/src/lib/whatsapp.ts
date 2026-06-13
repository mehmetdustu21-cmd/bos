/**
 * WhatsApp Integration Utilities
 * Generates WhatsApp links with pre-filled messages
 */

// Klinik AURA WhatsApp Business Number
const WHATSAPP_NUMBER = '905555555555'; // Replace with actual clinic number

/**
 * Generate WhatsApp link with pre-filled message
 * @param message - The message to send
 * @returns WhatsApp link URL
 */
export const generateWhatsAppLink = (message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

/**
 * Open WhatsApp with pre-filled message in new window
 * @param message - The message to send
 */
export const openWhatsApp = (message: string): void => {
  const link = generateWhatsAppLink(message);
  window.open(link, '_blank', 'noopener,noreferrer');
};
