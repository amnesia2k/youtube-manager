import { google } from "googleapis";
import { auth } from "@/lib/auth";

export default async function getYouTubeClient(req: Request) {
  const session = await auth.api.getSession({ headers: req.headers });

  const token = session?.session.token;

  if (!token) {
    throw new Error("Unauthorized: no access token");
  }

  const oAuth2 = new google.auth.OAuth2();

  oAuth2.setCredentials({
    access_token: token,
  });

  return google.youtube({ version: "v3", auth: oAuth2 });
}
