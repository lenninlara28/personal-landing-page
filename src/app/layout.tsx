import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lennin Lara | Senior Full Stack Developer",
  description:
    "Portafolio de Lennin Lara, Ingeniero de Sistemas y desarrollador full stack con 8 años de experiencia en React, Next.js, Node.js, AWS y Web3.",
  keywords: [
    "Desarrollador Full Stack",
    "Frontend Senior",
    "Blockchain Developer",
    "React",
    "Next.js",
    "Lennin Lara",
  ],
  authors: [{ name: "Lennin Lara" }],
  metadataBase: new URL("https://lenninlara28.github.io"),
  openGraph: {
    title: "Lennin Lara | Senior Full Stack Developer",
    description:
      "8 años llevando productos web y blockchain a producción con React, Next.js, Node.js y AWS.",
    url: "https://lenninlara28.github.io/personal-landing-page/",
    siteName: "Lennin Lara",
    locale: "es_CO",
    type: "website",
  },
};

import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/components/i18n-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
