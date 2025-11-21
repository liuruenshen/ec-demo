import { Login } from '@/storefront/components/ui/Login';

export interface EntryLayoutProps {
  className?: string;
  containerClassName?: string; // optional override for inner wrapper
}

export default function Page() {
  return (
    <div className="bg-columbia-blue dark:bg-charleston-green-lighter relative flex h-full w-screen items-center justify-center bg-contain bg-center bg-repeat-x">
      <div className="absolute top-0 bottom-0 left-0 z-1 hidden w-[calc((100dvw-(64rem*(100vmin/64rem)))/2+5dvw)] [backdrop-filter:blur(20px)] [mask:linear-gradient(90deg,black_90%,transparent)] lg:block"></div>
      <div className="z-10 w-full max-w-md px-6">
        <Login />
      </div>
      <div className="absolute top-0 right-0 bottom-0 z-1 hidden w-[calc((100dvw-(64rem*(100vmin/64rem)))/2+5dvw)] [backdrop-filter:blur(20px)] [mask:linear-gradient(270deg,black_90%,transparent)] lg:block"></div>
    </div>
  );
}
