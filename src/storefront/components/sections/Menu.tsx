import { Link } from 'react-router';

interface LinkProps {
  children: React.ReactNode;
  to: string;
}

function LinkBlock({ children, to }: LinkProps) {
  return (
    <Link
      className="cursor-pointer rounded-md px-2 py-1 hover:underline"
      to={to}
    >
      {children}
    </Link>
  );
}

export function Menu() {
  return (
    <div className="flex flex-row items-center justify-center gap-4 p-2">
      <LinkBlock to="/storefront/home">首頁</LinkBlock>
      <LinkBlock to="/storefront/products">商品</LinkBlock>
      <LinkBlock to="/storefront/tenders">招標</LinkBlock>
      <LinkBlock to="/storefront/about-us">關於我們</LinkBlock>
    </div>
  );
}
