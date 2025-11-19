import accounts from '@/data/accounts.json';
import { useProductContext } from '@/storefront/context/product';
import { LoginOutletContext } from '@/storefront/types/loginOutletContext';
import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { Link, useNavigate, useOutletContext } from 'react-router';

interface LinkProps {
  children: React.ReactNode;
  to: string;
}

interface HeaderProps {
  userId: string | null;
  userName: string | null;
  logout?: () => void;
  onSearch?: (keyword: string) => void;
}

function LinkBlock({ children, to }: LinkProps) {
  return (
    <Link
      className="cursor-pointer rounded-md px-2 py-1 hover:underline"
      to={to}
    >
      {children}
    </Link>
  );
}

export function Header({ userId, userName, logout }: HeaderProps) {
  const { setKeyword } = useProductContext();
  const navigate = useNavigate();
  const { setErpUserInfo, erpUserInfo } =
    useOutletContext<LoginOutletContext>();

  function loginErpAsAnotherUser(organizationUUID: string) {
    const account = accounts.find(
      (acc) => acc.organizationUUID === organizationUUID,
    );
    if (!account) {
      return;
    }

    setErpUserInfo(account.email, account.userName, account.organizationUUID);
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
          onChange={(e) => setKeyword(e.target.value)}
        />
      }
      {userId ? (
        <Button
          variant="outlined"
          size="small"
          color="primary"
          className="normal-case"
          onClick={() => {
            void navigate('/erp');
          }}
        >
          {erpUserInfo ? erpUserInfo.userName : userName}
        </Button>
      ) : null}
      {userId && process.env.NODE_ENV === 'development' ? (
        <Select
          className="w-30"
          variant="standard"
          size="small"
          onChange={(e) => {
            loginErpAsAnotherUser(e.target.value as string);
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
            logout?.();
          }}
        >
          登出
        </Button>
      ) : null}
    </div>
  );
}
