import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthSessionProvider from "./components/SessionProvider";
import { ReactNode } from "react";
import { Metadata } from 'next';

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });


export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'), 
  title: {
    default: 'Next App Store | Best Gadget & Fashion Store',
    template: '%s | Next App Store', 
  },
  description: 'Shop the latest gadgets and high-end fashion at Next App Store. Fast shipping and premium quality guaranteed.',
  keywords: ['gadgets', 'fashion', 'ecommerce', 'tech accessories', 'clothing'],

  openGraph: {
    title: 'Next App Store | Best Gadget & Fashion Store',
    description: 'Explore the best collection of gadgets and fashion items.',
    url: 'http://localhost:3000',
    siteName: 'Next App Store',
    images: [
      {
        url: "../../public", 
        width: 1200,
        height: 630,
        alt: 'Next App Store Hero Image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Next App Store | Gadgets & Fashion',
    description: 'The best gadgets and fashion trends in one place.',
    creator: '@yourstoretwitter',
    images: ['/twitter-image.jpg'],
  },

  alternates: {
    canonical: '/',
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({ children }: { children: ReactNode }): React.ReactElement {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <AuthSessionProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
