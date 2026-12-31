import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { APIError } from "better-auth/api";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.MONGODB_DB_NAME || "krishihaat");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 60, // Keep short so role and verification changes show up quickly
    },
  },

  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "user", input: true },
      phone: { type: "string", required: false, input: true },
      district: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      farmName: { type: "string", required: false, input: true },
      isVerified: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },

  // Must stay at the top level: Better Auth ignores databaseHooks inside "user".
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: {
            ...user,
            role: user.role === "operator" ? "operator" : "user",
            isVerified: false,
          },
        }),
      },
      update: {
        // Users can edit their profile, but never their own role.
        before: async (user) => {
          if (user.role !== undefined) {
            throw new APIError("BAD_REQUEST", { message: "role is not allowed to be changed" });
          }
        },
      },
    },
  },

  trustedOrigins: [
    "http://localhost:3000",
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, ""),
  ].filter(Boolean),
  plugins: [jwt()],
  database: mongodbAdapter(db, { client }),
});