import { Routes } from "@/routes";

export const websiteConfig = {
  metadata: {
    name: "LKSaaS",
    titleTemplate: "%s | LKSaaS",
    titleKey: "metadata.title",
    descriptionKey: "metadata.description",
    metadataBase: "http://localhost:3000",
    images: {
      ogImage: "/og.png",
      logoLight: "/logo.png",
      logoDark: "/logo-dark.png",
      favicon: "/favicon.ico",
    },
  },
  features: {
    enableAuth: true,
    enableBilling: true,
    enableCredits: true,
    enableNewsletter: true,
    enableTurnstileCaptcha: true,
    enableAnalytics: true,
    enableCrispChat: false,
    enableAI: false,
  },
  auth: {
    enableEmailPassword: true,
    enableEmailVerification: true,
    providers: {
      github: true,
      google: true,
    },
    roles: {
      defaultRole: "user",
      adminRole: "admin",
    },
    routes: {
      signIn: Routes.SignIn,
      signUp: Routes.SignUp,
      afterSignIn: Routes.Dashboard,
      afterSignUp: Routes.Dashboard,
    },
  },
  payment: {
    enablePayment: true,
    provider: "stripe",
    currency: "usd",
    checkoutMode: {
      subscription: true,
      oneTime: true,
    },
    routes: {
      pricing: Routes.Pricing,
      billing: Routes.Billing,
      customerPortalReturn: Routes.Billing,
    },
    webhookPath: "/api/webhooks/stripe",
  },
  price: {
    plans: [
      {
        id: "free",
        rank: 0,
        monthlyPrice: 0,
        annualPrice: 0,
        stripePriceIdEnv: "",
        href: Routes.SignUp,
        isFeatured: false,
        credits: 100,
      },
      {
        id: "pro",
        rank: 1,
        monthlyPrice: 29,
        annualPrice: 290,
        stripePriceIdEnv: "STRIPE_PRO_PRICE_ID",
        href: Routes.Pricing,
        isFeatured: true,
        credits: 1000,
      },
    ],
  },
  credits: {
    enableCredits: true,
    enablePackagesForFreePlan: false,
    registerGiftCredits: {
      enable: true,
      credits: 100,
      expireDays: 30,
    },
    packages: [
      {
        id: "starter",
        credits: 1000,
        price: 9,
        stripePriceIdEnv: "STRIPE_CREDITS_STARTER_PRICE_ID",
        expireDays: 365,
        href: Routes.Credits,
      },
      {
        id: "growth",
        credits: 5000,
        price: 39,
        stripePriceIdEnv: "STRIPE_CREDITS_GROWTH_PRICE_ID",
        expireDays: 365,
        href: Routes.Credits,
      },
    ],
  },
  newsletter: {
    provider: "resend",
    enableDoubleOptIn: false,
  },
  email: {
    provider: "resend",
    fromEnv: "EMAIL_FROM",
  },
  storage: {
    provider: "r2",
    publicUrlEnv: "NEXT_PUBLIC_STORAGE_PUBLIC_URL",
  },
  notification: {
    provider: "discord",
    channels: {
      payment: true,
      signup: true,
      contact: true,
      credits: true,
    },
  },
  analytics: {
    vercel: true,
    speedInsights: true,
    googleAnalyticsIdEnv: "NEXT_PUBLIC_GOOGLE_ANALYTICS_ID",
    umami: {
      websiteIdEnv: "NEXT_PUBLIC_UMAMI_WEBSITE_ID",
      scriptUrlEnv: "NEXT_PUBLIC_UMAMI_SCRIPT_URL",
    },
    plausible: {
      domainEnv: "NEXT_PUBLIC_PLAUSIBLE_DOMAIN",
    },
    openpanel: {
      clientIdEnv: "NEXT_PUBLIC_OPENPANEL_CLIENT_ID",
    },
  },
  captcha: {
    provider: "turnstile",
    siteKeyEnv: "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
    secretKeyEnv: "TURNSTILE_SECRET_KEY",
  },
  chatbox: {
    enableCrispChat: false,
    crispWebsiteIdEnv: "NEXT_PUBLIC_CRISP_WEBSITE_ID",
  },
  ai: {
    enableAI: false,
    provider: "mastra",
    mastra: {
      endpoint: "",
      apiKeyEnv: "MASTRA_API_KEY",
    },
  },
  social: {
    github: "",
    x: "",
    discord: "",
  },
} as const;
