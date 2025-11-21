'use client';

import { SingleClickEditingGrid } from '@/components/ui/SingleClickEditingGrid';
import { Product } from '@/storefront/types/product';
import { QuotationDetail } from '@/storefront/types/quotation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import InProgressIcon from '@mui/icons-material/Pending';
import ReplyIcon from '@mui/icons-material/Reply';
import { GridActionsCellItem, GridColDef } from '@mui/x-data-grid';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';

interface QuotationGridProps {
  organizationUUID: string;
  quotationItems: QuotationDetail[];
  productsMap: Record<string, Product>;
}

export function QuotationGrid({
  quotationItems,
  productsMap,
}: QuotationGridProps) {
  const router = useRouter();

  const derivedQuotations = useMemo(() => {
    const derivedQuotations = quotationItems.map((item) => {
      let contractState = '';

      const buyerAgreed = !!item.state.find(
        (i) => i.state === 'buyer-accepted',
      );

      const supplierAgreed = !!item.state.find(
        (i) => i.state === 'supplier-accepted',
      );

      const rejected = !!item.state.find(
        (i) => i.state === 'buyer-rejected' || i.state === 'supplier-rejected',
      );

      if (buyerAgreed && supplierAgreed) {
        contractState = '已成立合約';
      } else if (rejected) {
        contractState = '合約已終止';
      } else {
        contractState = '議價進行中';
      }

      return {
        ...item,
        contractState,
      };
    });

    return derivedQuotations;
  }, [quotationItems]);

  const columns: GridColDef<(typeof derivedQuotations)[0]>[] = useMemo(() => {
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
                  void router.push(
                    `/erp/quotation-list/show-product/${params.row.quotationUUID}`,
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
            <div
              className="flex h-full w-full cursor-pointer flex-row px-2 py-4"
              onClick={() => {
                void router.push(
                  `/erp/quotation-list/show-quotation/${params.row.quotationUUID}`,
                );
              }}
            >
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
            <div
              className="flex h-full w-full cursor-pointer flex-row px-2 py-4"
              onClick={() => {
                void router.push(
                  `/erp/quotation-list/show-quotation/${params.row.quotationUUID}`,
                );
              }}
            >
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
            <div
              className="flex h-full w-full cursor-pointer flex-row px-2 py-4"
              onClick={() => {
                void router.push(
                  `/erp/quotation-list/show-quotation/${params.row.quotationUUID}`,
                );
              }}
            >
              <div className="overflow-hidden text-left leading-6 whitespace-pre-wrap">
                {params.row.other}
              </div>
            </div>
          );
        },
      },
      {
        field: 'buyerLatestReply',
        headerName: '買家最新回應',
        width: 250,
        sortable: false,
        align: 'center',
        display: 'text',
        flex: 1,
        renderCell(params) {
          const messages = (params.row.messages ?? [])
            .filter((item) => item.source === 'buyer')
            .at(-1);

          return (
            <div
              className="flex h-full w-full cursor-pointer flex-row px-2 py-4"
              onClick={() => {
                void router.push(
                  `/erp/quotation-list/show-quotation/${params.row.quotationUUID}?last-buyer-reply=true`,
                );
              }}
            >
              <div className="overflow-hidden text-left leading-6 whitespace-pre-wrap">
                {messages ? messages.content : '尚無回應'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'contractState',
        headerName: '合約狀態',
        width: 80,
        sortable: false,
        align: 'center',
        renderCell(params) {
          const contractState = params.row.contractState;
          return (
            <div className="flex h-full w-full items-center justify-center">
              <div>
                {contractState === '議價進行中' && (
                  <InProgressIcon fontSize="large" color="primary" />
                )}
                {contractState === '已成立合約' && (
                  <CheckCircleIcon fontSize="large" color="primary" />
                )}
                {contractState === '合約已終止' && (
                  <ErrorIcon fontSize="large" color="error" />
                )}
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
        getActions(params) {
          return [
            <GridActionsCellItem
              key="reply"
              label="回覆"
              showInMenu={false}
              icon={<ReplyIcon />}
              onClick={() => {
                void router.push(
                  `/erp/quotation-list/show-quotation/${params.row.quotationUUID}?goto-reply-message-input=true`,
                );
              }}
            />,
          ];
        },
      },
    ];
  }, [productsMap, router]);

  return (
    <>
      <SingleClickEditingGrid<(typeof derivedQuotations)[0]>
        rows={derivedQuotations}
        rowHeight={200}
        columns={columns}
        getRowId={(param) => param.quotationUUID}
      />
    </>
  );
}
