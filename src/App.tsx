import { TailwindWrapper } from '@/frameworkBinding';
import '@/i18n';
import '@/styles/main.css';
import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { LoginOutletContext } from './storefront/types/loginOutletContext';

const loginTokenRegexp = /loginToken=([^;]+)/;
const userIdRegexp = /userId=([^;]+)/;
const userNameRegexp = /userName=([^;]+)/;

const App = () => {
  const [loginToken, setLoginToken] = useState<number | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  const navigate = useNavigate();

  function logout() {
    setLoginToken(null);
    setUserId(null);
    setUserName(null);

    document.cookie = `loginToken=; path=/; max-age=0; SameSite=Lax`;
    document.cookie = `userId=; path=/; max-age=0; SameSite=Lax`;
    document.cookie = `userName=; path=/; max-age=0; SameSite=Lax`;

    void navigate('/storefront/home');
  }

  const context: LoginOutletContext = {
    onLoginSuccess: (userId: string, userName: string) => {
      // Simulate a login token (in a real app, fetch from server)
      setLoginToken(Math.random());
      setUserId(userId);
      setUserName(userName);
    },
    logout,
    loginToken,
    userId,
    userName,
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

    void navigate('/storefront/home');
  }, [loginToken, userId, userName, navigate]);

  useEffect(() => {
    const matchToken = document.cookie.match(loginTokenRegexp);
    const matchUserId = document.cookie.match(userIdRegexp);
    const matchUserName = document.cookie.match(userNameRegexp);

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

      if (token && userId && userName) {
        setLoginToken(token);
        setUserId(userId);
        setUserName(userName);
      }
    } catch (e) {
      console.error('Error parsing cookies:', e);
    } finally {
      void navigate('/storefront/home');
    }
  }, [navigate]);

  return (
    <TailwindWrapper>
      <Outlet context={context} />
    </TailwindWrapper>
  );
};

export default App;
