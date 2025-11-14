import Products from '@/data/products.json';
import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { useNavigate, useOutletContext } from 'react-router';
import { ProductsGrid } from './ProductGrid';

const ShippingMethods = {
  Air: '空運',
  Sea: '海運',
  Road: '陸運',
};

interface ProductDetailProps {
  productId: string;
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const navigate = useNavigate();
  const loginContext = useOutletContext<LoginOutletContext>();
  const product = Products.find((item) => item.productUUID === productId);

  const isLoginIn = !!loginContext.userId && !!loginContext.organizationUUID;

  if (!product) {
    return (
      <div className="w-full bg-red-500 p-4 text-center text-white">
        產品不存在
      </div>
    );
  }

  async function requestForQuotation() {
    if (!isLoginIn) {
      if (productId) {
        await navigate(
          `/storefront/login?redirect=/storefront/product-detail/${productId}/quotation`,
        );
        return;
      }

      await navigate('/storefront/login');
      return;
    }

    void navigate(`/storefront/product-detail/${productId}/quotation`);
  }

  return (
    <Paper
      elevation={0}
      className="grid w-full grid-cols-[auto_1fr_1fr] grid-rows-1 items-stretch gap-8 p-0"
    >
      <div className="relative h-full w-40 lg:w-60">
        <div className="absolute top-0 right-0 bottom-0 left-0 overflow-scroll px-2 [scrollbar-color:#969696_transparent] [scrollbar-width:thin]">
          <ProductsGrid />
        </div>
      </div>
      <div className="flex h-full w-full flex-col gap-5">
        <Paper className="flex-1">
          <img className="min-w-70" src={product.url} alt={product.name} />
        </Paper>
        <Button
          variant="contained"
          className="w-full"
          onClick={() => void requestForQuotation()}
        >
          一鍵採購
        </Button>
      </div>
      <Paper className="grid w-full grid-cols-[auto_1fr] gap-4 p-5">
        <div className="rounded-md bg-slate-100 p-5 text-base">產品名稱</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.name}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">供應商名稱</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.supplierName}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">產品類別</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.category}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">重量</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.weight}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">容積</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.dimension}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">製造日期</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.manufacturingDate}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">運輸方式</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.shippingMethods
            .map(
              (item) => ShippingMethods[item as keyof typeof ShippingMethods],
            )
            .join(', ')}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">價格</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {`${product.priceRanges.join(' - ')} ${product.currency}`}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">製造日期</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          {product.manufacturingDate}
        </div>
        <div className="rounded-md bg-slate-100 p-5 text-base">產品參數</div>
        <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
          <div className="grid w-full grid-cols-[auto_1fr] gap-4">
            {Object.entries(product.characteristics).map(([key, value]) => {
              return (
                <div key={key}>
                  <div className="rounded-md bg-slate-50 p-3">{key}</div>
                  <div className="rounded-md bg-slate-50 p-3">
                    {Array.isArray(value) ? value.join(',') : value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Paper>
    </Paper>
  );
}
