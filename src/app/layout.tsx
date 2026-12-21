import type { Metadata } from "next";
import { Poppins, Solway } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";

const poppins = Poppins({
  variable: "--font-poppins-sans",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});
const solway = Solway({
  variable: "--font-solway-sans",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jatin Bhall | Full-Stack & Frontend Developer Portfolio",
  description:
    "Portfolio of Jatin Bhall — Full-Stack (MERN) and Frontend (React & Next.js) Developer with 2.5+ years of experience building scalable web applications, Node.js/Express microservices, MongoDB/PostgreSQL backends, and pixel-perfect UIs.",
  icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${solway.variable} ${poppins.variable} !font-gaegu antialiased bg-white text-primaryText bg-repeat bg-[url(/images/bg-image.svg)]`}
      >
        {children}
        <Navbar />
      </body>
    </html>
  )
}

