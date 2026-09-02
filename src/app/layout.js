import { Space_Grotesk, Inter } from 'next/font/google';
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['400', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  title: 'AI CV Checker',
  description: 'Review CV dan Resume instan dengan kecerdasan buatan bergaya Neobrutalism',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-sans bg-[#f4f4f0] text-black min-h-screen">
        {children}
      </body>
    </html>
  );
}
