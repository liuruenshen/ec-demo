import '@/i18n'; // Initialize i18n configuration
import '@/styles/main.css'; // Global styles
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';

import App from '@/App';
import Entry from '@/layouts/Entry';
import { Main } from '@/layouts/Main';
import { AboutUs } from '@/storefront/pages/AboutUs';
import { Business } from '@/storefront/pages/Business';
import { CompareProducts } from '@/storefront/pages/CompareProducts';
import { Home } from '@/storefront/pages/Home';
import { Login } from '@/storefront/pages/Login';
import { ProductDetail } from '@/storefront/pages/ProductDetail';
import { Products } from '@/storefront/pages/Products';
import { RequestForQuotation } from '@/storefront/pages/RequestForQuotation';
import { Tenders } from '@/storefront/pages/Tender';
import { WishList } from '@/storefront/pages/WishList';
import { QuotationAdapter } from './storefront/components/ui/QuotationAdapter';
import { AccessControl } from './storefront/components/widgets/AccessControl';
import { QuotationList } from './storefront/pages/QuotationList';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <Main />,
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
                        element: <QuotationAdapter />,
                      },
                    ],
                  },
                  {
                    path: 'show-quotation',
                    children: [
                      {
                        path: ':quotationId',
                        element: <QuotationAdapter />,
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
