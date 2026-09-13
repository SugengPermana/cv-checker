import { Space_Grotesk, Poppins } from 'next/font/google';
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['400', '700'],
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '700'],
});

export const metadata = {
  title: 'AI CV Checker',
  description: 'Review CV dan Resume instan dengan kecerdasan buatan bergaya Neobrutalism',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${poppins.variable}`}>
      <body className="font-poppins bg-[#f4f4f0] text-black min-h-screen">
        {children}
      </body>
    </html>
  );
}
