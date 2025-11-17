import { getProduct } from '@/storefront/model/products';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { useNavigate } from 'react-router';
import { ProductsGrid } from '../widgets/ProductGrid';

const ShippingMethods = {
  Air: '空運',
  Sea: '海運',
  Road: '陸運',
};

interface ProductDetailProps {
  productId: string;
  showProductsGrid?: boolean;
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const navigate = useNavigate();
  const product = getProduct(productId);

  if (!product) {
    return (
      <div className="w-full bg-red-500 p-4 text-center text-white">
        產品不存在
      </div>
    );
  }

  async function requestForQuotation() {
    await navigate(`/storefront/product-detail/${productId}/quotation`);
  }

  async function viewQuotationList() {
    await navigate(`/storefront/quotation-list`);
  }

  return (
    <div className="@container/pd m-0 h-full w-full p-0">
      <Paper
        elevation={0}
        className="product-detail-container grid w-full grid-cols-1 grid-rows-[min-content_min-content_1fr] items-stretch gap-4 p-0 @4xl/pd:grid-cols-[2fr_5fr] @4xl/pd:grid-rows-1 @6xl/pd:grid-cols-[2fr_3fr] @6xl/pd:gap-8 @xxl/pd:grid-cols-[15rem_3fr_4fr]"
      >
        <div className="product-grid-container relative hidden h-full w-full @xxl/pd:block">
          <div className="absolute top-0 right-0 bottom-0 left-0 overflow-scroll px-2 [scrollbar-color:#969696_transparent] [scrollbar-width:thin]">
            <ProductsGrid />
          </div>
        </div>
        <div className="flex h-full w-full flex-col gap-5">
          <Paper className="flex-1">
            <img className="min-w-40" src={product.url} alt={product.name} />
          </Paper>
          <div className="flex w-full gap-2">
            <Button
              variant="outlined"
              className="w-full"
              onClick={() => void viewQuotationList()}
            >
              詢價記錄
            </Button>
            <Button
              variant="contained"
              className="w-full"
              onClick={() => void requestForQuotation()}
            >
              一鍵採購
            </Button>
          </div>
        </div>
        <Paper className="grid w-full grid-cols-[auto_1fr] gap-4 p-5">
          <div className="rounded-md bg-slate-100 p-5 text-base">產品名稱</div>
          <div className="rounded-md bg-slate-200 p-5 text-xl font-bold">
            {product.name}
          </div>
          <div className="rounded-md bg-slate-100 p-5 text-base">
            供應商名稱
          </div>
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
                  <>
                    <div
                      key={`${key}-label`}
                      className="rounded-md bg-slate-50 px-4 py-3 font-medium"
                    >
                      {key}
                    </div>
                    <div
                      key={`${key}-value`}
                      className="rounded-md bg-slate-50 px-4 py-3"
                    >
                      {Array.isArray(value) ? value.join(',') : value}
                    </div>
                  </>
                );
              })}
            </div>
          </div>
        </Paper>
      </Paper>
    </div>
  );
}
