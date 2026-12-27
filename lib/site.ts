export const SCHOOL_NAME = "Fairview Academy";
export const SCHOOL_CITY = "Warri";
export const SCHOOL_ADDRESS = "12 Fairview Road, Warri, Delta State, Nigeria";
export const SCHOOL_PHONE_DISPLAY = "+234 904 035 5802";
export const SCHOOL_PHONE_TEL = "tel:+2349040355802";
export const WHATSAPP_NUMBER = "2349040355802";
export const WHATSAPP_MESSAGE =
  "Hi, I saw the school sample website and I want one for my school.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
