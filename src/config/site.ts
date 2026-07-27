export const siteConfig = {
  name: "Liftology",
  trainerName: "Liftology Trainer",
  whatsappNumber: "919650963368",
  email: "mayankgarg785mi@gmail.com",
  location: "Delhi NCR, India",
  instagram: "#",
  youtube: "#",
};

export const whatsappLinks = {
  general: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I'm interested in personal training sessions."
  )}`,
  hourly: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I'm interested in the Hourly Session plan."
  )}`,
  weekly: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I'm interested in the Weekly Package plan."
  )}`,
  monthly: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I'm interested in the Monthly Package plan."
  )}`,
  helpChoose: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I need help choosing a training plan."
  )}`,
  contact: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I'm interested in personal training sessions."
  )}`,
};

export const pricing = {
  hourly: { price: "₹500", period: "per session" },
  weekly: { price: "₹3,000", period: "per week" },
  monthly: { price: "₹10,000", period: "per month" },
};