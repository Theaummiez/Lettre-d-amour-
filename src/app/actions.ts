"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAccessToken, isSecretCodeCorrect } from "@/lib/access";

export async function unlockLetter(formData: FormData) {
  const submittedCode = formData.get("code");

  if (
    typeof submittedCode !== "string" ||
    !isSecretCodeCorrect(submittedCode)
  ) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    redirect("/?error=1");
  }

  const cookieStore = await cookies();
  cookieStore.set("letter_access", createAccessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  redirect("/lettre");
}
