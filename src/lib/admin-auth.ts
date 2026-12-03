import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const COOKIE_NAME = "boardunder_admin";

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const envPass = process.env.ADMIN_PASSWORD;
  if (!envPass) return false;
  if (envPass.startsWith("$2")) {
    return bcrypt.compare(password, envPass);
  }
  return password === envPass;
}

export async function hashAdminPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function isAdminSession(): Promise<boolean> {
  const jar = await cookies();
  return jar.get(COOKIE_NAME)?.value === "1";
}

export async function setAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE_NAME, "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}