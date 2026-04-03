"use server";

import { redirect } from "next/navigation";

export async function signInWithGithub() {
  // Redirect to the NextAuth signin page with GitHub provider
  redirect("/api/auth/signin?callbackUrl=/admin");
}

export async function signOutUser() {
  // Redirect to the NextAuth signout endpoint
  redirect("/api/auth/signout?callbackUrl=/");
}
