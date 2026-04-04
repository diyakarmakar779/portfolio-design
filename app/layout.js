import './globals.css';

export const metadata = {
  icons: {
    icon: '/icon.svg',
  },
};
export const metadata = {
  title: 'Diya Karmakar | UX Designer',
  description: 'I design meaningful digital experiences that connect people and technology.',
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
