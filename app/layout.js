import './globals.css';

export const metadata = {
  title: 'Diya Karmakar | Product Designer',
  description: 'A product designer who also builds the AI underneath it.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
