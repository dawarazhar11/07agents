import type { Metadata } from 'next';
import { Jost, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '07AGENTS | Neural Agent Command',
  description: 'Deploy autonomous AI agents for global intelligence operations',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jost.variable} ${jetbrainsMono.variable}`}>
      <body className="font-display antialiased bg-[#050505] text-white">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
