import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mamello Musekene | IT Project & Product Management",
  description:
    "Portfolio of Mamello Musekene — IT Project & Product Management × Systems Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}