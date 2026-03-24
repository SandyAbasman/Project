/**
 * API marks viewed state with `viewed`; older payloads may use `is_read` / `read`.
 */
export function isNotificationViewed(notification) {
  if (!notification) return false;
  if (notification.viewed === true) return true;
  if (notification.is_read === true || notification.read === true) return true;
  return false;
}
