import Alert from '@mui/material/Alert';
import Slide, { SlideProps } from '@mui/material/Slide';
import Snackbar, { SnackbarProps } from '@mui/material/Snackbar';

interface SnackAlertProps extends SnackbarProps {
  message: string;
  open: boolean;
  setOpen: (open: boolean) => void;
}

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

export function SnackAlert({
  message,
  open,
  setOpen,
  ...props
}: SnackAlertProps) {
  return (
    <Snackbar
      open={open}
      onClose={() => setOpen(false)}
      autoHideDuration={4000}
      color="warning"
      slots={{ transition: SlideTransition }}
      {...props}
    >
      <Alert
        severity="error"
        className="w-full"
        variant="filled"
        onClose={() => setOpen(false)}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
