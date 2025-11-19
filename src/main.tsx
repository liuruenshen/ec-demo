import '@/i18n'; // Initialize i18n configuration
import '@/styles/main.css'; // Global styles
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';

import App from '@/App';
import { AccessControl as ErpAccessControl } from '@/erp/components/widgets/AccessControl';
import { QuotationAdapter as ErpQuotationAdapter } from '@/erp/components/widgets/QuotationAdapter';
import { QuotationList as ErpQuotationList } from '@/erp/pages/QuotationList';
import Entry from '@/layouts/Entry';
import { AccessControl } from '@/storefront/components/widgets/AccessControl';
import { QuotationAdapter as StoreFrontQuotationAdapter } from '@/storefront/components/widgets/QuotationAdapter';
import { Main as StoreFrontMain } from '@/storefront/layouts/Main';
import { AboutUs } from '@/storefront/pages/AboutUs';
import { Business } from '@/storefront/pages/Business';
import { CompareProducts } from '@/storefront/pages/CompareProducts';
import { Home } from '@/storefront/pages/Home';
import { Login } from '@/storefront/pages/Login';
import { ProductDetail } from '@/storefront/pages/ProductDetail';
import { Products } from '@/storefront/pages/Products';
import { QuotationList } from '@/storefront/pages/QuotationList';
import { RequestForQuotation } from '@/storefront/pages/RequestForQuotation';
import { Tenders } from '@/storefront/pages/Tender';
import { WishList } from '@/storefront/pages/WishList';
import { ContextControl } from './erp/components/widgets/ContextControl';
import { Main } from './erp/layouts/Main';
import { ProductManagement } from './erp/pages/ProductManagement';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <StoreFrontMain />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: 'storefront',
            children: [
              {
                path: 'home',
                element: <Home />,
              },
              {
                path: 'compare-products',
                element: <CompareProducts />,
              },
              {
                path: 'wish-list',
                element: <WishList />,
              },
              {
                path: 'products',
                element: <Products />,
                children: [
                  {
                    path: ':category',
                    element: <Products />,
                  },
                ],
              },
              {
                path: 'product-detail',
                children: [
                  {
                    path: ':productId',
                    element: <ProductDetail />,
                    children: [
                      {
                        path: 'quotation',
                        element: (
                          <AccessControl>
                            <RequestForQuotation />
                          </AccessControl>
                        ),
                      },
                    ],
                  },
                ],
              },
              {
                path: 'business',
                element: <Business />,
              },
              {
                path: 'tenders',
                element: <Tenders />,
              },
              {
                path: 'about-us',
                element: <AboutUs />,
              },
              {
                path: 'quotation-list',
                element: (
                  <AccessControl>
                    <QuotationList />
                  </AccessControl>
                ),
                children: [
                  {
                    path: 'show-product',
                    children: [
                      {
                        path: ':quotationId',
                        element: <StoreFrontQuotationAdapter />,
                      },
                    ],
                  },
                  {
                    path: 'show-quotation',
                    children: [
                      {
                        path: ':quotationId',
                        element: <StoreFrontQuotationAdapter />,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        element: <Entry />,
        children: [
          {
            path: 'storefront',
            children: [
              {
                element: <Login />,
                path: 'login',
              },
            ],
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
                element: <ProductManagement />,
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

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
