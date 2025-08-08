import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { database } from "@/db";
import { google } from "googleapis";

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
);

export const auth = betterAuth({
  database: drizzleAdapter(database, {
    provider: "pg", // or "mysql", "sqlite"
  }),

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      accessType: "offline",
      prompt: "select_account+consent",
      scope: [
        "https://www.googleapis.com/auth/userinfo.email",
        "https://www.googleapis.com/auth/userinfo.profile",
        "https://www.googleapis.com/auth/youtube.readonly", // To read user's Watch Later, Playlists, etc.
        "https://www.googleapis.com/auth/youtube", // To insert/update/delete playlists and videos
        "https://www.googleapis.com/auth/youtube.force-ssl", // Often implicitly covered by 'youtube'
        "https://www.googleapis.com/auth/youtube.upload", // If you wanted to upload videos (not in scope)
      ],

      async refreshAccessToken(refreshToken) {
        oauth2Client.setCredentials({ refresh_token: refreshToken });
        const { credentials } = await oauth2Client.refreshAccessToken();

        return {
          accessToken: credentials.access_token!,
          refreshToken: credentials.refresh_token ?? refreshToken,
          expiresAt: credentials.expiry_date ?? undefined,
          idToken: credentials.id_token ?? undefined,
        };
      },
    },
  },
});
