import { ProductDetailDialog } from '@/erp/components/ui/ProductDetailDialog';
import { getProduct } from '@/model/products';
import { getQuotationByUUID } from '@/model/quotations';

export interface PageProductDetailProps {
  params: Promise<{ 'quotation-id': string }>;
}

export default async function PageProductDetail({
  params,
}: PageProductDetailProps) {
  const { 'quotation-id': quotationId } = await params;
  const quotation = await getQuotationByUUID(quotationId);
  const productDetail = quotation ? getProduct(quotation.productId) : undefined;

  if (!productDetail) {
    return <div>Product not found</div>;
  }

  return <ProductDetailDialog product={productDetail} />;
}
