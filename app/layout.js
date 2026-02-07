import "./globals.css";

export const metadata = {
  title: "DealHawk",
  description: "Your personal deal tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
