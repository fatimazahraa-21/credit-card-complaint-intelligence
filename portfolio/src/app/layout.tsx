import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import "./globals.css";
import "../../public/glass-material.css";
import "./liquid-glass.css";

export const metadata: Metadata = {
  title: { default: "Fatima Zahra | Business & Data Analytics", template: "%s | Fatima Zahra" },
  description: "Fatima Zahra — Business & Economics student at Drexel University, PECO/Exelon co-op, and business analytics portfolio. SQL, Power BI, advanced Excel, and automation.",
  openGraph: { title: "Fatima Zahra | Business & Data Analytics", description: DATA.description, siteName: "Fatima Zahra", locale: "en_US", type: "website" },
  robots: { index: true, follow: true },
  twitter: { title: "Fatima Zahra | Business & Data Analytics", card: "summary_large_image" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <TooltipProvider delayDuration={100}>
            {children}
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
