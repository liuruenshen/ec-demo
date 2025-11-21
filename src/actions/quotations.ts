'use server';

import {
  getAuthenticationInfo,
  getLoginTokenFromCookie,
} from '@/model/authentication';
import { getProduct } from '@/model/products';
import {
  getQuotationByUUID,
  saveQuotation,
  saveQuotationMessage,
} from '@/model/quotations';
import { QuotationDetail, QuotationState } from '@/storefront/types/quotation';
import { format } from 'date-fns';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function saveRequestOfQuotationAction(
  _previousState: unknown,
  formData: FormData,
) {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authInfo = await getAuthenticationInfo(loginToken);

  if (!authInfo) {
    redirect('/storefront/login');
  }

  const quantity = Number(formData.get('quantity') ?? 0);
  const quotationDetail = (formData.get('quotationDetail') ?? '') as string;
  const contactInfo = (formData.get('contactInfo') ?? '') as string;
  const other = (formData.get('other') ?? '') as string;
  const productId = (formData.get('productId') ?? '') as string;

  const product = getProduct(productId);
  if (!product) {
    return {
      success: false,
      error: 'product not found',
    };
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
    state: [
      { state: 'pending', date: format(new Date(), 'yyyy-MM-dd HH:mm:ss') },
    ],
    // Add other necessary fields here
  };

  await saveQuotation(quotationDetailBlock);
  revalidatePath('/storefront/quotation-list');
  redirect('/storefront/quotation-list');
}

export async function updateQuotationStateAction(
  _previousState: unknown,
  formData: FormData,
) {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authInfo = await getAuthenticationInfo(loginToken);

  if (!authInfo) {
    redirect('/storefront/login');
  }

  const quotationUUID = (formData.get('quotationUUID') ?? '') as string;
  const quotation = await getQuotationByUUID(quotationUUID);

  const newState = formData.get('state') as QuotationState | null;
  const source = (formData.get('source') ?? '') as 'supplier' | 'buyer';

  if (!quotation) {
    return {
      success: false,
      error: 'quotation not found',
    };
  }

  if (newState) {
    quotation.state.push({
      state: newState,
      date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    });
    await saveQuotation(quotation);
  }

  if (source === 'supplier') {
    revalidatePath(`/erp/quotation-detail/show-quotation/${quotationUUID}`);
    redirect(`/erp/quotation-list/show-quotation/${quotationUUID}`);
  } else {
    revalidatePath(
      `/storefront/quotation-detail/show-quotation/${quotationUUID}`,
    );
    redirect(`/storefront/quotation-list/show-quotation/${quotationUUID}`);
  }
}

export async function saveQuotationMessageAction(
  _previousState: unknown,
  formData: FormData,
) {
  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authInfo = await getAuthenticationInfo(loginToken);

  if (!authInfo) {
    redirect('/storefront/login');
  }

  const message = (formData.get('message') ?? '') as string;
  const quotationUUID = (formData.get('quotationUUID') ?? '') as string;
  const source = (formData.get('source') ?? '') as 'supplier' | 'buyer';

  if (!message.trim()) {
    return {
      success: false,
      error: 'empty message',
    };
  }

  const updatedQuotation = await saveQuotationMessage(
    message,
    quotationUUID,
    source,
  );

  if (!updatedQuotation) {
    return {
      success: false,
      error: 'quotation not found',
    };
  }

  if (source === 'supplier') {
    const inProgress = updatedQuotation.state.find(
      (item) => item.state === 'in-progress',
    );
    if (!inProgress) {
      updatedQuotation.state.push({
        state: 'in-progress',
        date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      });
      await saveQuotation(updatedQuotation);
    }
  }

  if (source === 'buyer') {
    revalidatePath(
      `/storefront/quotation-detail/show-quotation/${quotationUUID}`,
    );
    redirect(
      `/storefront/quotation-list/show-quotation/${quotationUUID}?last-supplier-reply=true`,
    );
  } else {
    revalidatePath(`/erp/quotation-detail/show-quotation/${quotationUUID}`);
    redirect(
      `/erp/quotation-list/show-quotation/${quotationUUID}?last-buyer-reply=true`,
    );
  }
}
