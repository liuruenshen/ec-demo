import { RequestForQuotation } from '@/storefront/components/widgets/RequestForQuotation';

interface PageQuotationProps {
  params: Promise<{ 'product-id': string; filter: string }>;
}

export default async function PageQuotation({ params }: PageQuotationProps) {
  const { 'product-id': productId } = await params;
  return <RequestForQuotation productId={productId} />;
}
