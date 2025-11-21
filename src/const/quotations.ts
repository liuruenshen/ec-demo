import { QuotationState } from '@/storefront/types/quotation';

export const QUOTATION_STATE_MAP: Record<QuotationState, string> = {
  pending: '等待供應商回覆',
  'in-progress': '進行中',
  'supplier-accepted': '供應商已接受合約',
  'supplier-rejected': '供應商已婉拒合約',
  'buyer-accepted': '買方已接受合約',
  'buyer-rejected': '買方已婉拒合約',
};
