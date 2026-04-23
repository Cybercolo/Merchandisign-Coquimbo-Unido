/** Número sin + para wa.me */
export const WHATSAPP_PHONE = '56930008823';

/**
 * Arma el link de WhatsApp con mensaje prellenado.
 * @param {string} [productName] - Si viene, incluye el nombre del producto en el texto.
 */
export function getWhatsAppUrl(productName) {
  const text = productName
    ? `Hola quiero comprar ${productName}`
    : 'Hola, quiero información sobre la tienda Coquimbo Unido';
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}
