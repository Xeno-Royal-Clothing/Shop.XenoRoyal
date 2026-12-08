export function money(amount: number) {
  return new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(amount);
}
export function whatsappLink(message: string) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801703498975").replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
