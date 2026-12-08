import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/lib/data";
import "./globals.css";
const font = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
export const metadata = { title: `${profile.name} | Portfolio`, description: profile.tagline };
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <Navbar />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
