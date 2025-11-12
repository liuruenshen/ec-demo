import '@/styles/main.css';
import GlobalStyles from '@mui/material/GlobalStyles';
import { StyledEngineProvider } from '@mui/material/styles';
import * as React from 'react';

interface TailwindWrapperProps {
  readonly children: React.ReactNode;
}

export function TailwindWrapper({ children }: TailwindWrapperProps) {
  return (
    <React.StrictMode>
      <StyledEngineProvider enableCssLayer>
        <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
        {children}
      </StyledEngineProvider>
    </React.StrictMode>
  );
}
