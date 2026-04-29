import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERP Frontend Replica",
  description: "A scalable Next.js ERP frontend inspired by the target Frappe ERP workspace.",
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
