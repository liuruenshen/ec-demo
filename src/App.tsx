import { TailwindWrapper } from '@/frameworkBinding';
import '@/i18n';
import '@/styles/main.css';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useEffect, useMemo, useState } from 'react';
import { Outlet, useNavigate, useSearchParams } from 'react-router';
import { LoginOutletContext } from './storefront/types/loginOutletContext';

const loginTokenRegexp = /loginToken=([^;]+)/;
const userIdRegexp = /userId=([^;]+)/;
const userNameRegexp = /userName=([^;]+)/;
const organizationUUIDRegexp = /organizationUUID=([^;]+)/;

const App = () => {
  const [loginToken, setLoginToken] = useState<number | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [organizationUUID, setOrganizationUUID] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect');
  const [erpUserInfo, setErpUserInfo] = useState<
    LoginOutletContext['erpUserInfo'] | null
  >(null);

  const navigate = useNavigate();

  async function logout() {
    setLoginToken(null);
    setUserId(null);
    setUserName(null);
    setOrganizationUUID(null);

    document.cookie = `loginToken=; path=/; max-age=0; SameSite=Lax`;
    document.cookie = `userId=; path=/; max-age=0; SameSite=Lax`;
    document.cookie = `userName=; path=/; max-age=0; SameSite=Lax`;
    document.cookie = `organizationUUID=; path=/; max-age=0; SameSite=Lax`;
    await navigate('/storefront/home');
  }

  const context: LoginOutletContext = {
    onLoginSuccess: (
      userId: string,
      userName: string,
      organizationUUID: string,
    ) => {
      // Simulate a login token (in a real app, fetch from server)
      setLoginToken(Math.random());
      setUserId(userId);
      setUserName(userName);
      setOrganizationUUID(organizationUUID);
    },
    setErpUserInfo: (
      userId: string,
      userName: string,
      organizationUUID: string,
    ) => {
      setErpUserInfo({ userId, userName, organizationUUID });
    },
    logout,
    loginToken,
    userId,
    userName,
    organizationUUID,
    erpUserInfo: erpUserInfo ?? undefined,
  };

  useEffect(() => {
    if (loginToken === null) {
      return;
    }

    document.cookie = `loginToken=${JSON.stringify(
      loginToken,
    )}; path=/; max-age=3600; SameSite=Lax`;
    document.cookie = `userId=${JSON.stringify(
      userId,
    )}; path=/; max-age=3600; SameSite=Lax`;
    document.cookie = `userName=${JSON.stringify(
      userName,
    )}; path=/; max-age=3600; SameSite=Lax`;
    document.cookie = `organizationUUID=${JSON.stringify(
      organizationUUID,
    )}; path=/; max-age=3600; SameSite=Lax`;

    void navigate('/storefront/home');
  }, [loginToken, userId, userName, organizationUUID, navigate]);

  useEffect(() => {
    const matchToken = document.cookie.match(loginTokenRegexp);
    const matchUserId = document.cookie.match(userIdRegexp);
    const matchUserName = document.cookie.match(userNameRegexp);
    const matchOrganizationUUID = document.cookie.match(organizationUUIDRegexp);

    try {
      const token = (
        matchToken && matchToken[1] ? JSON.parse(matchToken[1]) : null
      ) as number | null;
      const userId = (
        matchUserId && matchUserId[1] ? JSON.parse(matchUserId[1]) : null
      ) as string | null;
      const userName = (
        matchUserName && matchUserName[1] ? JSON.parse(matchUserName[1]) : null
      ) as string | null;
      const organizationUUID = (
        matchOrganizationUUID && matchOrganizationUUID[1]
          ? JSON.parse(matchOrganizationUUID[1])
          : null
      ) as string | null;

      if (token && userId && userName && organizationUUID) {
        setLoginToken(token);
        setUserId(userId);
        setUserName(userName);
        setOrganizationUUID(organizationUUID);
      }
    } catch (e) {
      console.error('Error parsing cookies:', e);
    } finally {
      void navigate('/storefront/home');
    }
  }, [navigate]);

  useEffect(() => {
    if (loginToken !== null && redirectUrl) {
      void navigate(redirectUrl);
    }
  }, [redirectUrl, loginToken, navigate]);

  const muiTheme = useMemo(() => createTheme(), []);

  return (
    <TailwindWrapper>
      <ThemeProvider theme={muiTheme}>
        <Outlet context={context} />
      </ThemeProvider>
    </TailwindWrapper>
  );
};

export default App;
