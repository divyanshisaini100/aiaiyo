import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AiAiYo — Make AI Work for Your Business",
  description: "Smart, practical AI solutions tailored for C-level leaders. Strategy Design, Opportunity Mapping, and Change Enablement.",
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
