import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { Outlet, useOutletContext } from 'react-router';

export function ContextControl() {
  const context = useOutletContext<LoginOutletContext>();
  const erpContext = { ...context };
  if (context.erpUserInfo) {
    erpContext.userId = context.erpUserInfo.userId;
    erpContext.userName = context.erpUserInfo.userName;
    erpContext.organizationUUID = context.erpUserInfo.organizationUUID;
    delete erpContext.erpUserInfo;
  }

  return <Outlet context={erpContext} />;
}
