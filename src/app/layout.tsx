import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/site/theme-provider";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://satyajeet.dev"),
  title: {
    default: "Satyajeet Singh — Software Development Engineer",
    template: "%s — Satyajeet Singh",
  },
  description:
    "Backend-focused software engineer building production SaaS with TypeScript, Node.js, Fastify and PostgreSQL.",
  keywords: [
    "Satyajeet Singh",
    "Software Engineer",
    "Backend Developer",
    "TypeScript",
    "Node.js",
    "Fastify",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "Pune",
  ],
  authors: [{ name: "Satyajeet Singh", url: "https://github.com/opsatya" }],
  creator: "Satyajeet Singh",
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://satyajeet.dev",
    title: "Satyajeet Singh — Software Development Engineer",
    description:
      "Backend-focused software engineer building production SaaS with TypeScript, Node.js, Fastify and PostgreSQL.",
    siteName: "Satyajeet Singh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satyajeet Singh — Software Development Engineer",
    description:
      "Backend-focused software engineer building production SaaS with TypeScript, Node.js, Fastify and PostgreSQL.",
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
    <html lang="en-IN" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body
        className={`min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-background`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Nav />
            <main className="flex-1 pt-20">{children}</main>
            <Footer />
          </div>
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
