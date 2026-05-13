import { apiKey } from "@better-auth/api-key";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";

import { websiteConfig } from "@/config/website";
import { getDb } from "@/db";
import {
  account,
  apiKey as apiKeyTable,
  session,
  user,
  verification,
} from "@/db/schema";

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;
const ONE_DAY_IN_MS = ONE_DAY_IN_SECONDS * 1000;
const API_KEY_RATE_LIMIT_WINDOW_MS = 1000 * 60;
const API_KEY_RATE_LIMIT_MAX_REQUESTS = 60;

type AuthEmailKind = "verify-email" | "forgot-password";

interface AuthEmailPayload {
  kind: AuthEmailKind;
  email: string;
  url: string;
}

const authDatabaseSchema = {
  user,
  session,
  account,
  verification,
  apikey: apiKeyTable,
} as const;

function getAuthBaseUrl() {
  return (
    process.env.BETTER_AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    websiteConfig.metadata.metadataBase
  );
}

function getSocialProviders() {
  const githubClientId = process.env.GITHUB_CLIENT_ID;
  const githubClientSecret = process.env.GITHUB_CLIENT_SECRET;
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

  return {
    ...(websiteConfig.auth.providers.github &&
    githubClientId &&
    githubClientSecret
      ? {
          github: {
            clientId: githubClientId,
            clientSecret: githubClientSecret,
          },
        }
      : {}),
    ...(websiteConfig.auth.providers.google &&
    googleClientId &&
    googleClientSecret
      ? {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          },
        }
      : {}),
  };
}

async function dispatchAuthEmail(payload: AuthEmailPayload) {
  // 认证层只调用邮件边界，真实 Resend/React Email provider 在 mail 模块任务中接入。
  if (process.env.NODE_ENV !== "production") {
    console.info("[auth-email:reserved]", {
      kind: payload.kind,
      email: payload.email,
      url: payload.url,
    });
  }
}

function createAuthInstance() {
  return betterAuth({
    appName: websiteConfig.metadata.name,
    baseURL: getAuthBaseUrl(),
    secret: process.env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema: authDatabaseSchema,
    }),
    emailAndPassword: {
      enabled: websiteConfig.auth.enableEmailPassword,
      requireEmailVerification: websiteConfig.auth.enableEmailVerification,
      sendResetPassword: async ({ user: authUser, url }) => {
        await dispatchAuthEmail({
          kind: "forgot-password",
          email: authUser.email,
          url,
        });
      },
    },
    emailVerification: {
      sendOnSignUp: websiteConfig.auth.enableEmailVerification,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user: authUser, url }) => {
        await dispatchAuthEmail({
          kind: "verify-email",
          email: authUser.email,
          url,
        });
      },
    },
    socialProviders: getSocialProviders(),
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: true,
          defaultValue: websiteConfig.auth.roles.defaultRole,
          input: false,
        },
      },
    },
    session: {
      expiresIn: ONE_DAY_IN_SECONDS * 30,
      updateAge: ONE_DAY_IN_SECONDS,
    },
    plugins: [
      admin({
        defaultRole: websiteConfig.auth.roles.defaultRole,
        adminRoles: [websiteConfig.auth.roles.adminRole],
      }),
      apiKey({
        defaultPrefix: "lk_",
        requireName: true,
        enableMetadata: true,
        references: "user",
        keyExpiration: {
          defaultExpiresIn: ONE_DAY_IN_MS * 365,
          maxExpiresIn: 365,
        },
        rateLimit: {
          enabled: true,
          timeWindow: API_KEY_RATE_LIMIT_WINDOW_MS,
          maxRequests: API_KEY_RATE_LIMIT_MAX_REQUESTS,
        },
      }),
      nextCookies(),
    ],
    advanced: {
      database: {
        generateId: false,
      },
      cookiePrefix: "better-auth",
      defaultCookieAttributes: {
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      },
    },
    trustedOrigins: [
      getAuthBaseUrl(),
      process.env.NEXT_PUBLIC_APP_URL,
      process.env.NEXT_PUBLIC_SITE_URL,
    ].filter((origin): origin is string => Boolean(origin)),
    rateLimit: {
      enabled: true,
    },
    account: {
      accountLinking: {
        enabled: true,
        trustedProviders: ["google", "github"],
      },
    },
  });
}

type AuthInstance = ReturnType<typeof createAuthInstance>;

let authInstance: AuthInstance | null = null;

export function getAuth(): AuthInstance {
  if (!authInstance) {
    authInstance = createAuthInstance();
  }

  return authInstance;
}
