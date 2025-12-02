import { QuotationDetail, QuotationItems } from '@/storefront/types/quotation';
import { format } from 'date-fns';
import fs from 'node:fs';
import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const QUOTATION_PATHS = path.resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../',
  'data',
  'quotations.json',
);
const writeFileAsync = promisify(fs.writeFile);
const readFileAsync = promisify(fs.readFile);

export async function getQuotations() {
  const quotations = await readFileAsync(QUOTATION_PATHS, 'utf8');

  try {
    return JSON.parse(quotations) as QuotationItems;
  } catch {
    return [] as QuotationItems;
  }
}

interface GetRequestOfQuotationsParams {
  supplierUUID: string;
}

export async function getRequestOfQuotations({
  supplierUUID,
}: GetRequestOfQuotationsParams) {
  const quotations = await getQuotations();

  try {
    return quotations.filter(
      (item) => item.supplierUUID === supplierUUID,
    ) as QuotationItems;
  } catch {
    return [];
  }
}

export async function saveQuotation(quotation: QuotationDetail) {
  const quotations = await getQuotations();
  const existingIndex = quotations.findIndex(
    (item) => item.quotationUUID === quotation.quotationUUID,
  );

  if (existingIndex !== -1) {
    quotations[existingIndex] = quotation;
  } else {
    quotations.push(quotation);
  }

  await writeFileAsync(QUOTATION_PATHS, JSON.stringify(quotations), 'utf8');
}

export async function getQuotationByUUID(quotationUUID: string) {
  const quotations = await getQuotations();
  return quotations.find(
    (quotation) => quotation.quotationUUID === quotationUUID,
  );
}

export async function saveQuotationMessage(
  message: string,
  quotationUUID: string,
  source: 'buyer' | 'supplier',
) {
  const quotation = await getQuotationByUUID(quotationUUID);
  if (!quotation) {
    return;
  }
  const newQuotation: QuotationDetail = {
    ...quotation,
    messages: [
      ...(quotation.messages || []),
      {
        content: message,
        source,
        date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      },
    ],
  };

  await saveQuotation(newQuotation);
  return newQuotation;
}

function init() {
  if (!fs.existsSync(QUOTATION_PATHS)) {
    fs.mkdirSync(path.dirname(QUOTATION_PATHS), { recursive: true });
    fs.writeFileSync(QUOTATION_PATHS, JSON.stringify([], null, 2), 'utf8');
  }
}

init();
