import { Metadata } from 'next';
import '../styles/main.css';

export const metadata: Metadata = {
  title: 'BizNet Demo',
  description: 'B2B E-commerce Platform Demo',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
