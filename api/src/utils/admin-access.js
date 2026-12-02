export const ADMIN_USER_TYPE = 2;

export function isAdminUser(user) {
  return Number(user?.userType) === ADMIN_USER_TYPE;
}
