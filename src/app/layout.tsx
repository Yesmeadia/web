import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.scss";
import Header from "@/components/layout/Header";
import "@/styles/mixins.scss"
import Footer from "@/components/layout/Footer";
import { Funnel_Display } from "next/font/google";

//  Import Google Font professionally
const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-funnel-display", // custom CSS variable
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://web.yesindiafoundation.com"),
  title: "YES INDIA FOUNDATION | YES India Makes an excellent India",
  description: "YES INDIA FOUNDATION is dedicated to supporting education, social welfare, community development, and youth empowerment across India. Join us in making a stronger, educated, and empowered nation.",
  keywords: [
    "YES India Foundation",
    "India NGO",
    "Non-profit organization",
    "Education support",
    "Social welfare",
    "Community development",
    "Youth empowerment",
    "Charity India",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    title: "YES INDIA FOUNDATION | YES India Makes an excellent India",
    description:
      "A trusted NGO focused on education, healthcare, empowerment, and community development across India. YES India Foundation works to build a better future.",
    siteName: "YES INDIA FOUNDATION",
    images: [
      {
        url: "/logo.png",
        alt: "YES INDIA FOUNDATION",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "YES INDIA FOUNDATION | YES India Makes an excellent India",
    description:
      "A trusted NGO focused on education, healthcare, empowerment, and community development across India. YES India Foundation works to build a better future.",
    images: ["/logo.png"],
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${funnelDisplay.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased" suppressHydrationWarning>
        <Header />
        {children}
        <Footer/>
      </body>

      {/* <body className="antialiased">{children}</body> */}
    </html>
  );
}