import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Changed from Geist
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Crypto Checkout",
  description: "Seamless crypto payments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} font-sans antialiased`} // Used outfit variable and font-sans
      >
        {children}
      </body>
    </html>
  );
}
