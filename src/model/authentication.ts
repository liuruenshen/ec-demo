import { compareAsc } from 'date-fns';
import { cookies } from 'next/headers';
import fs from 'node:fs';
import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const writeFileAsync = promisify(fs.writeFile);
const readFileAsync = promisify(fs.readFile);

export interface AuthenticationInfo {
  loginToken: number;
  userId: string;
  userName: string;
  organizationUUID: string;
  expirationDate: string;
  erpUserInfo?: {
    userId: string;
    userName: string;
    organizationUUID: string;
  };
}

const AUTH_FILE_PATH = path.resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../data',
  'auth.json',
);

function init() {
  if (!fs.existsSync(AUTH_FILE_PATH)) {
    fs.mkdirSync(path.dirname(AUTH_FILE_PATH), { recursive: true });
    fs.writeFileSync(AUTH_FILE_PATH, JSON.stringify([], null, 2), 'utf8');
  }
}

export async function updateErpUserInfo(
  loginToken: number,
  erpUserInfo: NonNullable<AuthenticationInfo['erpUserInfo']>,
) {
  const authData = await getAuthenticationInfo(loginToken);

  if (!authData) {
    return;
  }

  authData.erpUserInfo = erpUserInfo;
  await saveAuthentication(authData);
}

export async function saveAuthentication(authInfo: AuthenticationInfo) {
  const authData = (await getAuthenticationInfoList()) ?? [];

  const index = authData.findIndex(
    (item) => item.loginToken === authInfo.loginToken,
  );

  if (index !== -1) {
    authData[index] = authInfo;
  } else {
    authData.push(authInfo);
  }

  await writeFileAsync(
    AUTH_FILE_PATH,
    JSON.stringify(authData, null, 2),
    'utf8',
  );
}

export async function getAuthenticationInfoList(): Promise<
  AuthenticationInfo[] | null
> {
  try {
    const data = await readFileAsync(AUTH_FILE_PATH, 'utf8');
    return JSON.parse(data) as AuthenticationInfo[];
  } catch {
    return [] as AuthenticationInfo[];
  }
}

export async function getAuthenticationInfo(
  loginToken: number,
): Promise<AuthenticationInfo | null> {
  const authInfo = await getAuthenticationInfoList();
  const now = Date.now();

  return (
    authInfo?.find(
      (info) =>
        info.loginToken === loginToken &&
        compareAsc(now, new Date(info.expirationDate)) < 0,
    ) ?? null
  );
}

export async function getLoginTokenFromCookie(): Promise<number | undefined> {
  const cookieStore = await cookies();
  const loginToken = Number(cookieStore.get('loginToken')?.value || -1);

  const authInfo = await getAuthenticationInfo(loginToken);

  return loginToken && authInfo ? Number(loginToken) : undefined;
}

export async function clearAuthenticationInfo(loginToken: number) {
  const authInfo = await getAuthenticationInfoList();

  if (!authInfo || authInfo.length === 0) {
    return;
  }

  const updatedAuthInfo = authInfo.filter(
    (info) => info.loginToken !== loginToken,
  );

  await writeFileAsync(
    AUTH_FILE_PATH,
    JSON.stringify(updatedAuthInfo, null, 2),
    'utf8',
  );
}

init();
