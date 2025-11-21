'use client';

import { authenticateUser } from '@/actions/authentication';
import { decodeUrl } from '@/utils/urlEncoder';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { useRouter, useSearchParams } from 'next/navigation';
import { useActionState, useEffect, useRef, useState } from 'react';

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Minimal login component (email-only)
 * No validation logic.
 */
export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isError, setIsError] = useState(false);
  const [state, formAction, pending] = useActionState(authenticateUser, null);
  const searchParams = useSearchParams();
  const redirectUrl = searchParams?.get('redirect');
  const router = useRouter();
  const redirectRef = useRef(() => {});
  const redirectUrls = redirectUrl ? decodeUrl(redirectUrl) : [];

  async function redirectToUrl() {
    const urls = redirectUrls.length > 0 ? redirectUrls : ['/storefront/home'];
    let index = 0;
    for (const url of urls) {
      if (index === 0) {
        router.replace(url);
      } else {
        router.push(url);
      }

      index++;
      await sleep(100);
    }
  }
  // eslint-disable-next-line
  redirectRef.current = redirectToUrl;

  useEffect(() => {
    if (state?.success) {
      redirectRef.current();
    }
  }, [state?.success]);

  useEffect(() => {
    if (!state) return;
    if (state.success && isError) {
      // eslint-disable-next-line
      setIsError(false);
    } else if (!state.success && !isError) {
      setIsError(true);
    }
  }, [state, isError]);

  return (
    <Paper
      elevation={3}
      className="mx-auto flex w-full max-w-md flex-col gap-4 p-6"
    >
      <form action={formAction} className="flex flex-col gap-4">
        <TextField
          label="Email"
          type="email"
          fullWidth
          name="email"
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
          name="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          size="small"
        />
        <Button variant="contained" type="submit" disabled={pending || !email}>
          {pending ? <CircularProgress size={20} /> : 'Login'}
        </Button>
        {isError && <Alert severity="error">Login failed</Alert>}
      </form>
    </Paper>
  );
}
