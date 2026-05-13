export const Routes = {
  Home: "/",
  About: "/about",
  Pricing: "/pricing",
  Contact: "/contact",
  Changelog: "/changelog",
  Blog: "/blog",
  Docs: "/docs",
  Dashboard: "/dashboard",
  Settings: "/settings",
  Profile: "/settings/profile",
  Billing: "/settings/billing",
  ApiKeys: "/settings/api-keys",
  Credits: "/settings/credits",
  Admin: "/admin",
  AdminUsers: "/admin/users",
  AdminPayments: "/admin/payments",
  AdminCredits: "/admin/credits",
  AdminSettings: "/admin/settings",
  SignIn: "/auth/sign-in",
  SignUp: "/auth/sign-up",
  ForgotPassword: "/auth/forgot-password",
  ResetPassword: "/auth/reset-password",
  VerifyEmail: "/auth/verify-email",
  PrivacyPolicy: "/privacy-policy",
  TermsOfService: "/terms-of-service",
  RefundPolicy: "/refund-policy",
} as const;

export type AppRoute = (typeof Routes)[keyof typeof Routes];

export const LocaleRoutes = {
  DefaultLocale: "en",
  Locales: ["en", "zh"],
} as const;

export type AppLocale = (typeof LocaleRoutes.Locales)[number];

export const AuthRoutePrefixes = [
  Routes.SignIn,
  Routes.SignUp,
  Routes.ForgotPassword,
  Routes.ResetPassword,
  Routes.VerifyEmail,
] as const;

export const ProtectedRoutePrefixes = [
  Routes.Dashboard,
  Routes.Settings,
  Routes.Profile,
  Routes.Billing,
  Routes.ApiKeys,
  Routes.Credits,
] as const;

export const AdminRoutePrefixes = [
  Routes.Admin,
  Routes.AdminUsers,
  Routes.AdminPayments,
  Routes.AdminCredits,
  Routes.AdminSettings,
] as const;

export function withLocale(locale: AppLocale, route: AppRoute) {
  if (route === Routes.Home) return `/${locale}`;

  return `/${locale}${route}`;
}

export function withLocalePath(locale: AppLocale, pathname: string) {
  if (pathname === Routes.Home) return `/${locale}`;

  const normalizedPathname = pathname.startsWith("/")
    ? pathname
    : `/${pathname}`;

  return `/${locale}${normalizedPathname}`;
}
