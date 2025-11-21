import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { redirect } from 'next/navigation';

export async function Header() {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    redirect('/storefront/login');
  }

  return (
    <div className="flex h-full w-full items-center justify-end p-2 px-4">
      <div className="rounded-xl bg-slate-500 px-4 py-0.5">
        {authData.erpUserInfo?.userName ?? authData.userName}
      </div>
    </div>
  );
}
