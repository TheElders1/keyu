export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Tumbler Stores",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2347016575172",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+2347016575172",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "kaystores84@gmail.com",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "#",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL || "#",
  twitterUrl: process.env.NEXT_PUBLIC_TWITTER_URL || "https://x.com/Tumblerstores",
  bank: {
    accountName: process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME || "Tumbler Stores",
    bankName: process.env.NEXT_PUBLIC_BANK_NAME || "Your Bank",
    accountNumber: process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER || "0000000000",
  },
};

export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi",
  "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara", "Abuja (FCT)",
];
