import localFont from "next/font/local";
import { constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Attribution } from "@/components/attribution";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
  display: "swap",
});
export const metadata = constructMetadata();
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-white font-sans">
        <a
          href="#main"
          className="fixed -top-20 left-4 z-[100] bg-white p-3 focus:top-2"
        >
          Skip to content
        </a>
        <JsonLd />
        <Attribution />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
