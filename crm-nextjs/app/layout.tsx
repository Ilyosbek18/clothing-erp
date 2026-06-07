import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UzCloth CRM",
  description: "Rahimov Ilyosbek — UzCloth CRM tizimi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
