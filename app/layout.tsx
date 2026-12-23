import type { Metadata } from 'next';
import { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'PetroPulse - Strategic Oil Intelligence',
  description: 'PetroPulse review prototype for strategic oil intelligence.',
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-darker text-white">
        <div className="min-h-screen">
          <div role="status" className="border-b border-amber-800 bg-amber-950/80 px-4 py-2 text-center text-sm text-amber-100">
            Review prototype • Illustrative data only. Live market feeds and AI services are not connected.
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
