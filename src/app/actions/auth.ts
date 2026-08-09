"use server";

import { redirect } from "next/navigation";

export async function signOutUser() {
  redirect("/api/auth/signout?callbackUrl=/");
}
