import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ahmad Salman - Software Engineer Portfolio",
  description: "Software Engineer specializing in React.js, Next.js, and Nest.js. Passionate about creating innovative web applications with modern technologies.",
  keywords: ["Software Engineer", "React.js", "Next.js", "Nest.js", "Full Stack Developer", "Web Development"],
  authors: [{ name: "Ahmad Salman" }],
  creator: "Ahmad Salman",
  openGraph: {
    title: "Ahmad Salman - Software Engineer Portfolio",
    description: "Software Engineer specializing in React.js, Next.js, and Nest.js",
    url: "https://ahmadrajpoot.dev",
    siteName: "Ahmad Salman Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmad Salman - Software Engineer Portfolio",
    description: "Software Engineer specializing in React.js, Next.js, and Nest.js",
    creator: "@ahmadsalman",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
