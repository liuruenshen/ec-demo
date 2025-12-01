import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { redirect } from 'next/navigation';

export interface HeaderProps {
  children: React.ReactNode;
}

export async function Header({ children }: HeaderProps) {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    redirect('/storefront/login');
  }

  return (
    <div className="flex h-full w-full items-center justify-end gap-10 p-2 px-4">
      {children}
      <div className="gap-10 rounded-xl bg-slate-500 px-4 py-0.5">
        {authData.erpUserInfo?.userName ?? authData.userName}
      </div>
    </div>
  );
}
