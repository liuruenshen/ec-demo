import { Link } from 'react-router';

export function Menu() {
  return (
    <section className="flex w-full flex-col items-center gap-4 p-4 pt-8">
      <h2 className="pb-4 text-xl tracking-wider">管理介面</h2>
      <Link
        to="/erp/quotation-list"
        className="cursor-pointer rounded-lg border border-gray-400 px-8 py-2 text-xl tracking-widest hover:bg-gray-200 hover:text-black"
      >
        報價請求單
      </Link>
    </section>
  );
}
