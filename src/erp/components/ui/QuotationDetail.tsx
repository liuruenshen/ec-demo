import { QuotationDetail as QuotationDetailType } from '@/storefront/types/quotation';
import Paper from '@mui/material/Paper';

interface QuotationDetailProps {
  quotationDetail: QuotationDetailType;
}

export function QuotationDetail({ quotationDetail }: QuotationDetailProps) {
  return (
    <Paper className="ite flex w-full flex-col items-stretch gap-2 p-4">
      <div className="w-full rounded-sm bg-slate-100 p-4">詢價內容</div>
      <div className="w-full p-4 text-xl whitespace-pre-wrap">
        {quotationDetail?.quotationDetail}
      </div>
      <div className="w-full rounded-sm bg-slate-100 p-4">聯絡資訊</div>
      <div className="w-full p-4 text-xl whitespace-pre-wrap">
        {quotationDetail?.contactInfo}
      </div>
      <div className="w-full rounded-sm bg-slate-100 p-4">其它</div>
      <div className="w-full p-4 text-xl whitespace-pre-wrap">
        {quotationDetail?.other}
      </div>
    </Paper>
  );
}
