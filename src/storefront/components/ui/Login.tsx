import accounts from '@/data/accounts.json';
import { LoginProps } from '@/storefront/types/loginOutletContext';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
 * Minimal login component (email-only)
 * No validation logic.
 */
export function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);

    try {
      await sleep(Math.random() * 2000); // Simulate network delay

      const loginInfo = accounts.find(
        (info) => info.email === email && info.pass === password,
      );

      if (loginInfo) {
        onLoginSuccess?.(
          loginInfo.email,
          loginInfo.userName,
          loginInfo.organizationUUID,
        );
      } else {
        setIsError(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Paper
      elevation={3}
      className="mx-auto flex w-full max-w-md flex-col gap-4 p-6"
    >
      <form
        onSubmit={(e) => {
          void onSubmit(e);
        }}
        className="flex flex-col gap-4"
      >
        <TextField
          label="Email"
          type="email"
          fullWidth
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          size="small"
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          size="small"
        />
        <Button
          variant="contained"
          type="submit"
          disabled={isLoading || !email}
        >
          {isLoading ? <CircularProgress size={20} /> : 'Login'}
        </Button>
        {isError && <Alert severity="error">Login failed</Alert>}
      </form>
    </Paper>
  );
}
