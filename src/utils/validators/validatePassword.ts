import type { TFunction } from "i18next";

import { MIN_PASSWORD_LENGTH } from "@/consts";

export function validatePassword(
  password: string,
  t: TFunction<"common">,
): string | null {
  if (!password) return t("validators.required");
  if (password.length < MIN_PASSWORD_LENGTH) {
    return t("validators.password_min_length", { length: MIN_PASSWORD_LENGTH });
  }
  return null;
}
