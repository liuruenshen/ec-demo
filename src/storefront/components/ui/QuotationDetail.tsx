import { getQuotationByUUID } from '@/storefront/model/quotations';
import Paper from '@mui/material/Paper';

interface QuotationDetailProps {
  quotationUUID: string;
}

export function QuotationDetail({ quotationUUID }: QuotationDetailProps) {
  const quotation = getQuotationByUUID(quotationUUID);

  return (
    <Paper className="ite flex w-full flex-col items-stretch gap-2 p-4">
      <div className="w-full rounded-sm bg-slate-100 p-4">詢價內容</div>
      <div className="w-full p-4 text-xl whitespace-pre-wrap">
        {quotation?.quotationDetail}
      </div>
      <div className="w-full rounded-sm bg-slate-100 p-4">聯絡資訊</div>
      <div className="w-full p-4 text-xl whitespace-pre-wrap">
        {quotation?.contactInfo}
      </div>
      <div className="w-full rounded-sm bg-slate-100 p-4">其它</div>
      <div className="w-full p-4 text-xl whitespace-pre-wrap">
        {quotation?.other}
      </div>
    </Paper>
  );
}
