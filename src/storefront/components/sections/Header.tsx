'use client';

import { logout, updateErpUserInfoAction } from '@/actions/authentication';
import { useClientRouting } from '@/hooks/useClientRouting';
import { useDebounce } from '@/storefront/hooks/useDebounce';
import { Account } from '@/storefront/types/accounts';
import { decodeSearchParams, encodeSearchParams } from '@/utils/searchParam';
import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Link from 'next/link';
import { useActionState, useState, useTransition } from 'react';

interface LinkProps {
  children: React.ReactNode;
  to: string;
}

interface HeaderProps {
  userId: string | null;
  userName: string | null;
  logout?: () => void;
  onSearch?: (keyword: string) => void;
  accounts: Account[];
}

function LinkBlock({ children, to }: LinkProps) {
  return (
    <Link
      className="cursor-pointer rounded-md px-2 py-1 hover:underline"
      href={to}
    >
      {children}
    </Link>
  );
}

export function Header({ userId, userName, accounts }: HeaderProps) {
  const { routingFunction, routeInfo } = useClientRouting();
  const [erpOrganizationUUID, setErpOrganizationUUID] = useState<string>('');
  const [_state, logoutAction] = useActionState(logout, null);
  const [_uState, updateErpUserInfo] = useActionState(
    updateErpUserInfoAction,
    null,
  );
  const [pending, startTransition] = useTransition();
  const searchParams = decodeSearchParams(routeInfo.filter ?? '');
  const searchKeyword = searchParams?.get('keyword') ?? '';
  const debouncedFn = useDebounce<[string]>({
    fn: (kw: string) => {
      const currentParams = decodeSearchParams(routeInfo.filter ?? '');
      currentParams.set('page', '1');
      if (kw.trim() === '') {
        currentParams.delete('keyword');
      } else {
        currentParams.set('keyword', kw);
      }

      routingFunction({ filter: encodeSearchParams(currentParams) });
    },
    delay: 300,
  });

  function loginErpAsAnotherUser(organizationUUID: string) {
    const account = accounts.find(
      (acc) => acc.organizationUUID === organizationUUID,
    );
    if (!account) {
      return;
    }
    startTransition(() => {
      const formData = new FormData();
      formData.append('userId', account.email);
      formData.append('userName', account.userName);
      formData.append('organizationUUID', account.organizationUUID);
      updateErpUserInfo(formData);
    });
  }

  return (
    <div className="flex flex-row items-center justify-end gap-4 p-2">
      {userId ? (
        <LinkBlock to="/storefront/compare-products">比較商品</LinkBlock>
      ) : null}
      {userId ? (
        <LinkBlock to="/storefront/wish-list">最愛商品</LinkBlock>
      ) : null}
      {userId ? null : (
        <LinkBlock to="/storefront/login">登入／加入會員</LinkBlock>
      )}
      {
        <TextField
          size="small"
          variant="standard"
          className="rounded-sm"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
          onChange={(e) => {
            debouncedFn(e.target.value);
          }}
          defaultValue={searchKeyword}
        />
      }
      {userId ? (
        <Link href="/erp" target="_blank">
          <Button
            component="span"
            variant="outlined"
            loading={pending}
            size="small"
            color="primary"
            className="normal-case"
          >
            {userName}
          </Button>
        </Link>
      ) : null}
      {userId ? (
        <Select
          className="w-30"
          variant="standard"
          size="small"
          value={erpOrganizationUUID}
          onChange={(e) => {
            setErpOrganizationUUID(e.target.value);
            loginErpAsAnotherUser(e.target.value);
          }}
        >
          {accounts.map((account) => (
            <MenuItem key={account.email} value={account.organizationUUID}>
              {account.email}
            </MenuItem>
          ))}
        </Select>
      ) : null}
      {userId ? (
        <Button
          variant="text"
          size="small"
          color="primary"
          className="normal-case"
          onClick={() => {
            startTransition(() => logoutAction());
          }}
        >
          登出
        </Button>
      ) : null}
    </div>
  );
}
