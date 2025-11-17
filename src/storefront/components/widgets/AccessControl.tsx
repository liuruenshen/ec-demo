import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { useEffect } from 'react';
import { useMatches, useNavigate, useOutletContext } from 'react-router';

interface AccessControlProps {
  children: React.ReactNode;
}

export function AccessControl({ children }: AccessControlProps) {
  const matches = useMatches();
  const loginContext = useOutletContext<LoginOutletContext>();
  const navigate = useNavigate();

  const isLoginIn = !!loginContext.userId && !!loginContext.organizationUUID;
  const path = matches.at(-1)?.pathname || '';

  useEffect(() => {
    if (!isLoginIn) {
      void navigate(`/storefront/login?redirect=${encodeURIComponent(path)}`);
    }
  }, [isLoginIn, navigate, path]);

  return <>{isLoginIn ? children : null}</>;
}
