import '@/i18n'; // Initialize i18n configuration
import '@/styles/main.css'; // Global styles
import { StrictMode } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';

import App from '@/App';
import { AccessControl as ErpAccessControl } from '@/erp/components/widgets/AccessControl';
import { QuotationAdapter as ErpQuotationAdapter } from '@/erp/components/widgets/QuotationAdapter';
import { QuotationList as ErpQuotationList } from '@/erp/pages/QuotationList';
import { ContextControl } from './erp/components/widgets/ContextControl';
import { Main } from './erp/layouts/Main';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        children: [
          {
            index: true,
          },
        ],
      },
      {
        element: (
          <ErpAccessControl>
            <ContextControl />
          </ErpAccessControl>
        ),
        path: 'erp',
        children: [
          {
            index: true,
            element: <Main />,
          },
          {
            element: <Main />,
            children: [
              {
                path: 'product-management',
              },
              {
                path: 'quotation-list',
                element: <ErpQuotationList />,
                children: [
                  {
                    path: 'show-product',
                    children: [
                      {
                        path: ':quotationId',
                        element: <ErpQuotationAdapter />,
                      },
                    ],
                  },
                  {
                    path: 'show-quotation',
                    children: [
                      {
                        path: ':quotationId',
                        element: <ErpQuotationAdapter />,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);

export function RenderApp() {
  return (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}

export default RenderApp;
