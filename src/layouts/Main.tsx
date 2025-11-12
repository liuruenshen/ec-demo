import { Header } from '@/storefront/components/sections/Header';
import { Menu } from '@/storefront/components/sections/Menu';
import { Outlet } from 'react-router';

export function Main() {
  return (
    <div className="m-0 grid h-full w-full grid-cols-1 grid-rows-[min-content_min-content_1fr_min-content] gap-0 p-0">
      <header className="bg-gray-200 px-4 py-2 text-black">
        <Header />
      </header>
      <nav className="bg-sky-900 px-4 text-white">
        <Menu />
      </nav>
      <main className="bg-gray-300 p-4 text-black">
        <Outlet />
      </main>
      <footer className="bg-slate-800 p-4 text-white">Footer</footer>
    </div>
  );
}
