import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import clsx from 'clsx';
import { Outlet, useOutletContext } from 'react-router';

export interface EntryLayoutProps {
  className?: string;
  containerClassName?: string; // optional override for inner wrapper
}

/**
 * EntryLayout
 * Full-viewport layout that centers its child content both vertically and horizontally.
 * Useful for login, splash, or error pages.
 */
export function Entry({ className, containerClassName }: EntryLayoutProps) {
  const context = useOutletContext<LoginOutletContext>();

  return (
    <div
      className={clsx(
        'bg-columbia-blue dark:bg-charleston-green-lighter relative flex h-screen min-h-screen w-screen items-center justify-center [background-image:url("/images/bkg.webp")] bg-contain bg-center bg-repeat-x',
        className,
      )}
    >
      <div className="absolute top-0 bottom-0 left-0 z-1 hidden w-[calc((100dvw-(64rem*(100vmin/64rem)))/2+5dvw)] [backdrop-filter:blur(20px)] [mask:linear-gradient(90deg,black_90%,transparent)] lg:block"></div>
      <div className={clsx('z-10 w-full max-w-md px-6', containerClassName)}>
        <Outlet context={context} />
      </div>
      <div className="absolute top-0 right-0 bottom-0 z-1 hidden w-[calc((100dvw-(64rem*(100vmin/64rem)))/2+5dvw)] [backdrop-filter:blur(20px)] [mask:linear-gradient(270deg,black_90%,transparent)] lg:block"></div>
    </div>
  );
}

export default Entry;
