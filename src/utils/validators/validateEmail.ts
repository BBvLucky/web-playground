import type { TFunction } from "i18next";

export function validateEmail(email: string, t: TFunction<"common">): string | null {
  if (!email) return t("validators.required");
  if (!/^\S+@\S+\.\S+$/.test(email)) return t("validators.invalid_email");
  return null;
}
