import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { useOutletContext } from 'react-router';

export function Header() {
  const context = useOutletContext<LoginOutletContext>();

  return (
    <div className="flex h-full w-full items-center justify-end p-2 px-4">
      <div className="rounded-xl bg-slate-500 px-4 py-0.5">
        {context.userName}
      </div>
    </div>
  );
}
