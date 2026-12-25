import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Container } from "@/components/common/container";
import { Navbar } from "@/components/common/navbar";
import { Footer } from "@/components/common/footer";
import { InteractionFeedback } from "@/components/common/interaction-feedback";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, SOCIAL_IMAGE } from "@/config/site";
import { themeScript } from "@/lib/theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Althaf K.A",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      "Selected web applications, AI products, and cloud infrastructure built by Althaf K.A.",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [SOCIAL_IMAGE],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Selected web applications, AI products, and cloud infrastructure built by Althaf K.A.",
    images: [SOCIAL_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans")}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <InteractionFeedback />
        <TooltipProvider>
          <Container className="flex flex-col pb-0">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </Container>
        </TooltipProvider>
      </body>
    </html>
  );
}
