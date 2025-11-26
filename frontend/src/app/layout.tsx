import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css';
import BootstrapClient from '@/components/BootstrapClient';

export const metadata: Metadata = {
  title: 'Nikkei - News Portal',
  description: 'Your favorite news portal',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
