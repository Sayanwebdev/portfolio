import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.sayan.qzz.io"),
  title: "Sayan Mondal | VLSI & Microelectronics | IC Fab & VLSI Design",
  description: "Personal portfolio of Sayan Mondal - M.Tech scholar in VLSI & Microelectronics. Specializing in IC fabrication, VLSI design, semiconductor devices, software automation, and cloud DevOps.",
  keywords: ["VLSI", "IC Fabrication", "Microelectronics", "VLSI Design", "Semiconductor", "DevOps", "Cloud", "Next.js", "Python"],
  authors: [{ name: "Sayan Mondal" }],
  creator: "Sayan Mondal",
  icons: {
    icon: "/profile%20pic%20(1).jpeg",
    shortcut: "/profile%20pic%20(1).jpeg",
    apple: "/profile%20pic%20(1).jpeg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.sayan.qzz.io",
    title: "Sayan Mondal | VLSI & Microelectronics | IC Fab & VLSI Design",
    description: "Personal portfolio of Sayan Mondal - M.Tech in VLSI & Microelectronics, IC Fabrication, VLSI Design, and Cloud Automation.",
    siteName: "Sayan Mondal Portfolio",
    images: [
      {
        url: "/profile%20pic%20(1).jpeg",
        width: 800,
        height: 800,
        alt: "Sayan Mondal Profile Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sayan Mondal | ECE Student & Developer",
    description: "Personal portfolio of Sayan Mondal - Frontend developer, Python enthusiast, and IoT/ML developer.",
    creator: "@sayanwebdev",
    images: ["/profile%20pic%20(1).jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
