import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IoT Micro-Climate & Precision Agriculture",
  description: "ESP32 + Cloud Firestore Smart Monitoring & Irrigation Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
