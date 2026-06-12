// Centralised contact & brand placeholders. Replace these later from a single place.
export const CONTACT = {
  // Replace with the real WhatsApp number (international format, digits only) when ready.
  whatsappNumber: "15550000000",
  whatsappPrefill:
    "Hi Ugly Duckling Growth — I'd like to book a free Growth Audit for my business.",
  email: "hello@uglyducklinggrowth.com",
  businessName: "Ugly Duckling Growth",
};

export const buildWhatsAppLink = (text) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text || CONTACT.whatsappPrefill)}`;
