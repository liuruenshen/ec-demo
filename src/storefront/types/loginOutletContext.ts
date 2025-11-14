export interface LoginProps {
  onLoginSuccess?: (
    userId: string,
    userName: string,
    organizationUUID: string,
  ) => void; // optional callback on successful login
}

export interface LoginOutletContext extends LoginProps {
  loginToken: number | null;
  userId: string | null;
  userName: string | null;
  logout(this: void): void;
  organizationUUID: string | null;
}
