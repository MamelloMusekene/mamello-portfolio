import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mamello Musekene | Software Development & Project Delivery",
  description:
    "Mamello Musekene — Systems Development, software projects, product thinking and technical project delivery. Explore selected work, skills, education and experience.",
  openGraph: {
    title: "Mamello Musekene | Software Development & Project Delivery",
    description:
      "A portfolio across software development, systems thinking and project delivery.",
    type: "website",
  },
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
