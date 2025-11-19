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
  logout(this: void): Promise<void>;
  organizationUUID: string | null;
  setErpUserInfo(
    this: void,
    userId: string,
    userName: string,
    organizationUUID: string,
  ): void;
  erpUserInfo?: {
    userId: string;
    userName: string;
    organizationUUID: string;
  };
}
