import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata = {
  title: 'Balaji Dental and Orthodontic Clinic',
  description: 'Premium Dental Care by Dr. Parijat Pallav M.D.S.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-warm-white text-navy font-sans antialiased selection:bg-gold/30 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
