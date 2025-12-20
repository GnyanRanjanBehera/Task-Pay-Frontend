export interface UserModel {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface User {
  userId: number;
  name: string;
  mobileNumber: string;
  role: string;
  createdAt: string;
}