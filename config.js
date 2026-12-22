window.SITE_CONFIG = {
  supabaseUrl: "https://wvcjomdrnpbznzdjuaxv.supabase.co",
  supabaseKey: "sb_publishable_27LT039YP7BChKshQu3V3g_KXIJ1DEe",
  // Sign in with Google and Microsoft ("azure"), both set up in Supabase.
  oauth: ["google", "azure"],
  // Pro (Stripe, LIVE, Managed Payments: sold through Link; VAT added at checkout).
  paymentLinks: {
    month: "https://buy.stripe.com/8x27sEbJggNY704biic7u00",
    year: "https://buy.stripe.com/00w9AM00y8hs3NSfyyc7u01"
  },
  prices: { month: "£8 + VAT a month", year: "£75 + VAT a year", yearNote: "save 22% · £90 a year with UK VAT", monthNote: "£9.60 a month with UK VAT · cancel any time" },
  portalLink: "https://billing.stripe.com/p/login/8x27sEbJggNY704biic7u00",
  priceLabel: "£8 + VAT a month"
};
