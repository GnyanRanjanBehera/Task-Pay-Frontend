export class ApiUrls {
  static AUTH = {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
  };

  static USER = {
    byEmail: (email: string) => `/users/email/${email}`,
  };
}