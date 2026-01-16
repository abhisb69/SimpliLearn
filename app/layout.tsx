import localFont from "next/font/local";
import "./globals.css";
import type { Metadata } from "next";

const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.ttf",
  variable: "--font-satoshi",
  weight: "900",
  display: "swap",
});

// ✅ CHANGE APP / TAB NAME HERE
export const metadata: Metadata = {
  title: "Executive Leadership Event",
  description: "High-scale leadership and workforce insights",
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={satoshi.variable}>
      <body className="font-satoshi">
        {children}
      </body>
    </html>
  );
}
