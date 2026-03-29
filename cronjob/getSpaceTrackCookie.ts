import { env } from "@/env";
import { BASE_URL } from "./";

export async function getSpaceTrackCookie() {
  console.log("Space-Track'e giriş yapılıyor...");
  const loginUrl = `${BASE_URL}/ajaxauth/login`;
  const response = await fetch(loginUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      identity: env.ST_IDENTIFIER,
      password: env.ST_PASSWORD,
    }),
  });

  if (!response.ok)
    throw new Error("Giriş başarısız oldu. Kimlik bilgilerini kontrol et.");
  const setCookieHeader = response.headers.get("set-cookie");
  if (!setCookieHeader)
    throw new Error("Giriş başarısız oldu. Kimlik bilgilerini kontrol et.");

  return setCookieHeader;
}
