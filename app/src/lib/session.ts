import { cookies } from "next/headers";
import { verifyAuthToken } from "@/lib/auth";

export async function getCurrentUserId(): Promise<string | null> {
  const token = cookies().get("auth_token")?.value;

  if (!token) return null;

  const payload = verifyAuthToken(token);

  if (!payload) return null;

  return payload.userId;
}

