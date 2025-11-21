import { getQuotationByUUID } from '@/model/quotations';
import { QuotationDetailWithMessage } from '@/storefront/components/ui/QuotationDetailWithMessage';

interface PageQuotationDetailProps {
  params: Promise<{
    'quotation-id': string;
  }>;
}

export default async function PageQuotationDetail({
  params,
}: PageQuotationDetailProps) {
  const { 'quotation-id': quotationId } = await params;
  const quotationDetail = await getQuotationByUUID(quotationId);

  if (!quotationDetail) {
    return <div>Quotation not found</div>;
  }
  return <QuotationDetailWithMessage quotationDetail={quotationDetail} />;
}
