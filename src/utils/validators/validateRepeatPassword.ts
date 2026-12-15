import type { TFunction } from "i18next";

export function validateRepeatPassword(
  password: string,
  confirm: string,
  t: TFunction<"common">,
): string | null {
  if (!confirm) return t("validators.confirm_required");
  if (password !== confirm) return t("validators.passwords_mismatch");
  return null;
}
