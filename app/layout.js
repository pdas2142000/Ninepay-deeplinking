import './globals.css';

export const metadata = {
  title: 'Ninepay — Pay Smarter',
  description: 'The next generation fintech app for seamless payments, transfers, and money management. Download Ninepay on iOS and Android.',
  keywords: 'fintech, payments, money transfer, digital wallet, Ninepay',
  openGraph: {
    title: 'Ninepay — Pay Smarter',
    description: 'The next generation fintech app. Download on App Store & Google Play.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
