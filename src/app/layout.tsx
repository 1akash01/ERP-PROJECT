import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SRV Electricals ERP",
  description: "SRV Electricals - ERP workspace powered by Next.js.",
  icons: {
    icon: "/srv-favicon.png",
    shortcut: "/srv-favicon.png",
    apple: "/srv-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
