import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitZone - Transform Your Body, Transform Your Life",
  description: "Premium fitness center offering world-class training, state-of-the-art equipment, and expert trainers to help you achieve your fitness goals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
