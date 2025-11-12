import { Link } from 'react-router';

interface LinkProps {
  children: React.ReactNode;
  to: string;
}

function LinkBlock({ children, to }: LinkProps) {
  return (
    <a className="cursor-pointer rounded-md px-2 py-1 hover:underline">
      <Link to={to}>{children}</Link>
    </a>
  );
}

export function Header() {
  return (
    <div className="flex flex-row items-center justify-end gap-4 p-2">
      <LinkBlock to="/storefront/compare-products">比較商品</LinkBlock>
      <LinkBlock to="/storefront/wish-list">最愛商品</LinkBlock>
      <LinkBlock to="/storefront/login">登入／加入會員</LinkBlock>
    </div>
  );
}
