'use server';

import { getAuthenticationInfo } from '@/model/authentication';
import { getProduct } from '@/model/products';
import { saveQuotation, saveQuotationMessage } from '@/model/quotations';
import { QuotationDetail } from '@/storefront/types/quotation';
import { format } from 'date-fns';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function saveRequestOfQuotationAction(
  _previousState: unknown,
  formData: FormData,
) {
  const quantity = Number(formData.get('quantity') ?? 0);
  const quotationDetail = (formData.get('quotationDetail') ?? '') as string;
  const contactInfo = (formData.get('contactInfo') ?? '') as string;
  const other = (formData.get('other') ?? '') as string;
  const productId = (formData.get('productId') ?? '') as string;

  const product = getProduct(productId);

  const cookieStore = await cookies();
  const loginToken = Number(cookieStore.get('loginToken')?.value || -1);

  const authInfo = await getAuthenticationInfo(loginToken);

  if (!authInfo || !product) {
    redirect('/storefront/home');
  }

  const quotationDetailBlock: QuotationDetail = {
    quantity,
    quotationDetail,
    contactInfo,
    other,
    productId,
    date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    requestOrganizationUUID: authInfo.organizationUUID,
    supplierUUID: product?.supplierUUID,
    messages: [],
    quotationUUID: crypto.randomUUID(),
    // Add other necessary fields here
  };

  await saveQuotation(quotationDetailBlock);
  revalidatePath('/storefront/quotation-list');
  redirect('/storefront/quotation-list');
}

export async function saveQuotationMessageAction(
  _previousState: unknown,
  formData: FormData,
) {
  const message = (formData.get('message') ?? '') as string;
  const quotationUUID = (formData.get('quotationUUID') ?? '') as string;
  const source = (formData.get('source') ?? '') as 'supplier' | 'buyer';

  if (!message.trim()) {
    return {
      success: false,
      error: 'empty message',
    };
  }

  await saveQuotationMessage(message, quotationUUID, source);

  revalidatePath(
    `/storefront/quotation-detail/show-quotation/${quotationUUID}`,
  );
  redirect(
    `/storefront/quotation-list/show-quotation/${quotationUUID}?last-supplier-reply=true`,
  );
}
