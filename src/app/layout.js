import { Space_Grotesk, Poppins } from 'next/font/google';
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Analytics } from "@vercel/analytics/next"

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
      <body className="font-poppins bg-[#F5F3EF] text-black min-h-screen">
        <AuthProvider>{children}</AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
