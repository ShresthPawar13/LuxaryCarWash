export const WHATSAPP_NUMBER = "917219879502"; 

export function buildWhatsAppBookingUrl({
  selectedPackages = [],
  selectedAddons = [],
  name = "",
  note = "",
  date = "",
  timeSlot = "",
  address = "",
  mapsLink = "",
} = {}) {
  const lines = [];

  lines.push("Hi *CleanerBuddy*! I would like to book the following service(s):");
  lines.push("");

  let total = 0;

  if (selectedPackages.length > 0) {
    lines.push("*Selected Packages:*");
    selectedPackages.forEach((pkg) => {
      const qty = pkg.qty || 1;
      const subtotal = (pkg.numericPrice || 0) * qty;
      total += subtotal;
      lines.push(`• ${pkg.name} (x${qty}) — ₹${subtotal.toLocaleString("en-IN")}`);
    });
    lines.push("");
  }

  if (selectedAddons.length > 0) {
    lines.push("*Selected Add-ons:*");
    selectedAddons.forEach((addon) => {
      total += addon.numericPrice || 0;
      lines.push(`• ${addon.title} — ₹${(addon.numericPrice || 0).toLocaleString("en-IN")}`);
    });
    lines.push("");
  }

  if (total > 0) {
    lines.push(`*Estimated Total:* ₹${total.toLocaleString("en-IN")}`);
    lines.push("");
  }

  if (name || note || date || timeSlot || address || mapsLink) {
    lines.push("*Booking Details:*");
    if (name) lines.push(`• Name: ${name}`);
    if (note) lines.push(`• Vehicle / Note: ${note}`);
    if (date) lines.push(`• Preferred Date: ${date}`);
    if (timeSlot) lines.push(`• Time Slot: ${timeSlot}`);
    if (address) lines.push(`• Address: ${address}`);
    if (mapsLink) lines.push(`• Google Maps Pin: ${mapsLink}`);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}