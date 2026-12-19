import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Muhammad Ali Raza | Full-Stack Developer",
    template: "%s | Muhammad Ali Raza",
  },
  description:
    "Portfolio of Muhammad Ali Raza, a full-stack developer building web products with Next.js, TypeScript and Tailwind CSS.",
    metadataBase: new URL(site.url),
openGraph: {
  type: "website",
  siteName: site.name,
  title: "Muhammad Ali Raza | Full-Stack Developer",
  description: site.tagline,
},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
  <head>
    <script
      dangerouslySetInnerHTML={{
        __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`,
      }}
    />
  </head>
  <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
    <Navbar />
    {children}
    <Footer />
  </body>
</html>
  );
}
