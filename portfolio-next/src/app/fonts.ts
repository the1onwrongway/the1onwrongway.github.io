import { Inter_Tight, Space_Grotesk, JetBrains_Mono } from 'next/font/google';

export const supreme = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-supreme',
  display: 'swap',
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});