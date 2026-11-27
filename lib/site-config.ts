export const siteConfig = {
  brandPrimary: "Gentle",
  brandSecondary: "Maine Coons",
  fullName: "Gentle Maine Coons",
  description:
    "Pedigree European Giant Maine Coons, based in Brisbane, Queensland.",
  email: "gentlemaincoon@gmail.com",
  phone: "+61 420 128 313",
  phoneTel: "+61420128313",
  whatsappNumber: "61420128313",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gentlemainecoon.com",
  locationCity: "Brisbane",
  locationState: "QLD",
  locationPostcode: "4000",
  locationCountry: "AU",
  indexNowKey: "2b5aead34f043001820a369cc7917a25",
};

const WHATSAPP_MESSAGE =
  "Hi! I'm interested in learning more about your Maine Coon kittens. Could you please share more details and current availability? Thank you!";

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
