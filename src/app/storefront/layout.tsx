import { loadAccounts } from '@/model/accounts';
import { getAuthenticationInfo } from '@/model/authentication';
import { Header } from '@/storefront/components/sections/Header';
import { Menu } from '@/storefront/components/sections/Menu';
import { cookies } from 'next/headers';

export default async function LayoutStoreFrontMain({
  children,
}: {
  children?: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const loginToken = cookieStore.get('loginToken')?.value ?? -1;

  const info = await getAuthenticationInfo(Number(loginToken));
  const accounts = await loadAccounts();

  return (
    <main className="relative m-0 grid w-full grid-cols-1 grid-rows-[repeat(2,min-content)_1fr_min-content] gap-0 p-0">
      <div className="sticky top-0 z-1000">
        <header className="bg-gray-200 px-4 py-2 text-black">
          <Header
            userId={info?.userId ?? null}
            userName={info?.erpUserInfo?.userName ?? info?.userName ?? null}
            accounts={accounts}
          />
        </header>
        <nav className="bg-sky-900 px-4 text-white">
          <Menu />
        </nav>
      </div>
      <div className="relative h-75 w-full [background-image:url('/images/banner.png')] bg-cover bg-center bg-repeat-x">
        <div className="absolute top-0 bottom-0 left-0 z-1 hidden w-[calc((100dvw-64rem)/2+5dvw)] [backdrop-filter:blur(20px)] [mask:linear-gradient(90deg,black_90%,transparent)] lg:block"></div>
        <img
          src="/images/banner.png"
          className="m-auto h-75 w-256 object-cover"
          alt="Banner"
        />
        <div className="absolute top-0 right-0 bottom-0 z-1 hidden w-[calc((100dvw-64rem)/2+5dvw)] [backdrop-filter:blur(20px)] [mask:linear-gradient(270deg,black_90%,transparent)] lg:block"></div>
      </div>
      <main className="h-full bg-white p-4 text-black">{children}</main>
      <footer className="bg-slate-800 p-4 text-white">Footer</footer>
    </main>
  );
}
