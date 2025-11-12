import { Login as LoginComponent } from '@/storefront/components/ui/Login';
import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import { useOutletContext } from 'react-router';
/**
 * Login page (email-only auth placeholder)
 * Wraps the Login component in the centered EntryLayout.
 */
export function Login() {
  const { onLoginSuccess } = useOutletContext<LoginOutletContext>();

  return <LoginComponent onLoginSuccess={onLoginSuccess} />;
}
