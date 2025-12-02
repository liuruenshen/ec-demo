'use server';

import { loadAccounts } from '@/model/accounts';
import {
  AuthenticationInfo,
  clearAuthenticationInfo,
  getAuthenticationInfo,
  getLoginTokenFromCookie,
  saveAuthentication,
  updateErpUserInfo,
} from '@/model/authentication';
import { addSeconds, format } from 'date-fns';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export type AuthenticationUserState = null | {
  success: boolean;
  message?: string;
};

export async function authenticateUser(
  _previousState: AuthenticationUserState,
  formData: FormData,
) {
  const accounts = await loadAccounts();

  const loginInfo = accounts.find((info) => {
    return (
      info.email === formData.get('email') &&
      info.pass === formData.get('password')
    );
  });

  try {
    if (loginInfo) {
      const authData: AuthenticationInfo = {
        loginToken: Math.random(),
        userId: loginInfo.userName,
        userName: loginInfo.userName,
        organizationUUID: loginInfo.organizationUUID,
        expirationDate: format(
          addSeconds(new Date(), 3600),
          'yyyy-MM-dd HH:mm:ss',
        ),
      };

      await saveAuthentication(authData);

      const cookieStore = await cookies();
      cookieStore.set('loginToken', JSON.stringify(authData.loginToken), {
        maxAge: 3600,
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
      });
      cookieStore.set('userId', JSON.stringify(authData.userId), {
        maxAge: 3600,
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
      });
      cookieStore.set('userName', JSON.stringify(authData.userName), {
        maxAge: 3600,
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
      });
      cookieStore.set(
        'organizationUUID',
        JSON.stringify(authData.organizationUUID),
        {
          maxAge: 3600,
          httpOnly: true,
          sameSite: 'lax',
          path: '/',
        },
      );

      return { success: true, message: 'Authentication successful' };
    } else {
      const cookieStore = await cookies();
      cookieStore.delete('loginToken');
      cookieStore.delete('userId');
      cookieStore.delete('userName');
      cookieStore.delete('organizationUUID');

      return { success: false, message: 'Invalid credentials' };
    }
  } catch (e) {
    console.error('Authentication Error:', e);
    return {
      success: false,
      message: 'Authentication failed due to server error',
    };
  }
}

export async function updateErpUserInfoAction(
  _previousState: unknown,
  formData: FormData,
) {
  const userId = formData.get('userId') as string;
  const userName = formData.get('userName') as string;
  const organizationUUID = formData.get('organizationUUID') as string;

  const loginToken = (await getLoginTokenFromCookie()) ?? -1;
  const authInfo = await getAuthenticationInfo(loginToken);

  if (!authInfo) {
    redirect('/storefront/login');
  }

  await updateErpUserInfo(loginToken, {
    userId,
    userName,
    organizationUUID,
  });

  revalidatePath('/storefront');

  return { success: true };
}

export async function logout(_previousState: unknown) {
  const cookieStore = await cookies();
  const loginToken = cookieStore.get('loginToken')?.value ?? null;

  if (loginToken) {
    cookieStore.delete('loginToken');
    cookieStore.delete('userId');
    cookieStore.delete('userName');
    cookieStore.delete('organizationUUID');
  }

  const numLoginToken = loginToken ? Number(loginToken) : -1;
  await clearAuthenticationInfo(numLoginToken);

  redirect('/storefront/home');
}
