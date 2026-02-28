export const contactConfig = {
  companyNameEn: "Three Crowns Medical",
  companyNameAr: "شركة التيجان الثلاثة الطبية",
  email: "Info@threecrownsmedical.com",
  phone: "+387603279263",
  whatsappNumber: "+387603279263",
  instagramUrl: "https://instagram.com/threecrownsmedical",
  facebookUrl: "https://www.facebook.com/profile.php?id=61565447480398",
};

export function whatsappLink(prefill?: string): string {
  const text = prefill ? `?text=${encodeURIComponent(prefill)}` : "";
  return `https://wa.me/${contactConfig.whatsappNumber}${text}`;
}
