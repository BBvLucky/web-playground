import type { TFunction } from "i18next";

/**
 * Преобразует технические ошибки Supabase в понятные сообщения для пользователя.
 *
 * @param error - Объект ошибки от Supabase с свойством message
 * @param t   - Функция перевода из i18next (useT)
 * @returns Понятное сообщение об ошибке
 */
export function getUserFriendlyError(
  error: { message: string },
  t: TFunction<"common">,
): string {
  // Ошибки регистрации
  if (error.message.includes("The email already has an associated account")) {
    return t("authErrors.email_already_registered");
  }

  if (error.message.includes("Email confirmation is required")) {
    return t("authErrors.email_confirmation_required_registration");
  }

  // Ошибки входа
  if (
    error.message.includes("Invalid login credentials") ||
    error.message.includes("Incorrect email or password")
  ) {
    return t("authErrors.invalid_credentials");
  }

  if (error.message.includes("Rate limit")) {
    return t("authErrors.rate_limit");
  }

  // Ошибки подтверждения email
  if (
    error.message.includes("Email confirmation is required") ||
    error.message.includes("confirm your email")
  ) {
    return t("authErrors.email_confirmation_required_login");
  }

  // Общие ошибки Supabase
  if (error.message.includes("Invalid grant")) {
    return t("authErrors.invalid_grant");
  }

  if (error.message.includes("Session expired")) {
    return t("authErrors.session_expired");
  }

  // Если ошибка неизвестная — показываем сообщение из Supabase
  return error.message || t("authErrors.generic");
}
