import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/ui/BottomNav";
import TopHeader from "@/components/ui/TopHeader";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MeterMate",
  description: "Automated household submeter management",
  icons: {
    icon: "/metermate-icon.png", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased min-h-screen`}>
        <TopHeader />
        <div className="min-h-screen pb-16">
          {children}
        </div>
        
        <BottomNav />
      </body>
    </html>
  );
}