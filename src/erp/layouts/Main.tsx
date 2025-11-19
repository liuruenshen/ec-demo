import { Menu } from '@/erp/components/sections/Menu';
import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { Outlet, useOutletContext } from 'react-router';
import { Header } from '../components/sections/Header';

export function Main() {
  const context = useOutletContext<LoginOutletContext>();
  return (
    <main className="grid h-full w-full grid-cols-[auto_1fr] grid-rows-[auto_1fr]">
      <nav className="relative row-span-3 h-full w-70 border-r border-r-neutral-800 bg-metallic-blue [background-image:url('/images/erp-banner.png')] [background-size:150%] bg-bottom bg-no-repeat text-white shadow-2xl">
        <Menu />
        <div className="absolute right-0 bottom-0 left-0 z-10 h-[calc(280px*1.6)] [background:linear-gradient(180deg,var(--color-metallic-blue)_5%,transparent)]"></div>
      </nav>
      <header className="relative h-15 w-full bg-liberty bg-cover bg-center bg-repeat-x text-white">
        <Header />
      </header>
      <section className="relative h-full w-full bg-neutral-300 p-7">
        <div className="h-full w-full overflow-hidden rounded-xl bg-neutral-200">
          <Outlet context={context} />
        </div>
      </section>
    </main>
  );
}
