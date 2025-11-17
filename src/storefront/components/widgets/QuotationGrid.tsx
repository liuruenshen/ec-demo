import { getProductsMap } from '@/storefront/model/products';
import { getQuotations } from '@/storefront/model/quotations';
import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { QuotationDetailOutletContext } from '@/storefront/types/productDetailOutletContext';
import { QuotationDetail } from '@/storefront/types/quotation';
import ReplyIcon from '@mui/icons-material/Reply';
import { GridActionsCellItem, GridColDef } from '@mui/x-data-grid';
import { useEffect, useMemo, useState } from 'react';
import { Outlet, useMatch, useNavigate, useOutletContext } from 'react-router';
import { SingleClickEditingGrid } from '../ui/SingleClickEditingGrid';

export function QuotationGrid() {
  const quotationItems = useMemo(() => getQuotations(), []);
  const productsMap = useMemo(() => getProductsMap(), []);
  const loginContext = useOutletContext<LoginOutletContext>();
  const matches = useMatch(
    '/storefront/quotation-list/show-product/:quotationId',
  );
  const navigate = useNavigate();
  const showProductByQuotationId = matches?.params.quotationId || '';

  const [quotationContext, setQuotationContext] =
    useState<QuotationDetailOutletContext>({
      ...loginContext,
      open: false,
      closeHandler: async () => {
        await navigate('/storefront/quotation-list');
      },
    });

  const columns: GridColDef<QuotationDetail>[] = useMemo(() => {
    return [
      {
        field: 'date',
        headerName: '下單日期',
        width: 170,
        sortable: false,
        align: 'center',
        display: 'text',
      },
      {
        field: 'product-image',
        headerName: '產品圖片',
        width: 200,
        sortable: false,
        align: 'center',
        renderCell: (params) => {
          const productId = params.row.productId;
          if (!productId || !productsMap[productId]) {
            return null;
          }

          return (
            <div className="flex h-full w-full items-center justify-center">
              <img
                src={productsMap[productId].url}
                alt="Product"
                className="w-50 cursor-pointer rounded-xl"
                onClick={() => {
                  void navigate(
                    `/storefront/quotation-list/show-product/${params.row.quotationUUID}`,
                  );
                }}
              />
            </div>
          );
        },
      },
      {
        field: 'quotationDetail',
        headerName: '詢價內容',
        width: 250,
        sortable: false,
        align: 'left',
        display: 'text',
        flex: 1,
        renderCell(params) {
          return (
            <div className="flex h-full w-full flex-row px-2 py-4">
              <div className="overflow-hidden text-left leading-6 whitespace-pre-wrap">
                {params.row.quotationDetail}
              </div>
            </div>
          );
        },
      },
      {
        field: 'contactInfo',
        headerName: '聯絡資訊',
        width: 250,
        sortable: false,
        align: 'left',
        display: 'text',
        flex: 1,
        renderCell(params) {
          return (
            <div className="flex h-full w-full flex-row px-2 py-4">
              <div className="overflow-hidden text-left leading-6 whitespace-pre-wrap">
                {params.row.contactInfo}
              </div>
            </div>
          );
        },
      },
      {
        field: 'other',
        headerName: '其他',
        width: 250,
        sortable: false,
        align: 'left',
        display: 'text',
        flex: 1,
        renderCell(params) {
          return (
            <div className="flex h-full w-full flex-row px-2 py-4">
              <div className="overflow-hidden text-left leading-6 whitespace-pre-wrap">
                {params.row.other}
              </div>
            </div>
          );
        },
      },
      {
        field: 'supplierLatestReply',
        headerName: '最新回應',
        width: 250,
        sortable: false,
        align: 'center',
        display: 'text',
        flex: 1,
        renderCell(params) {
          const messages = (params.row.messages ?? [])
            .filter((item) => item.source === 'supplier')
            .at(-1);

          return (
            <div className="flex h-full w-full flex-row px-2 py-4">
              <div className="overflow-hidden text-left leading-6 whitespace-pre-wrap">
                {messages ? messages.content : '尚無回應'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'actions',
        type: 'actions',
        width: 150,
        sortable: false,
        getActions() {
          return [
            <GridActionsCellItem
              key="reply"
              label="回覆"
              showInMenu={false}
              icon={<ReplyIcon />}
            />,
          ];
        },
      },
    ];
  }, [productsMap, navigate]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuotationContext((prev) => {
      return {
        ...prev,
        open: !!showProductByQuotationId,
        quotationUUID: showProductByQuotationId,
      };
    });
  }, [showProductByQuotationId]);

  return (
    <>
      <SingleClickEditingGrid<QuotationDetail>
        rows={quotationItems}
        rowHeight={200}
        columns={columns}
        getRowId={(param) => param.quotationUUID}
      />
      <Outlet context={quotationContext} />
    </>
  );
}
