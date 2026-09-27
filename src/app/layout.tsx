import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteMain } from "@/components/layout/site-main";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";

export const metadata: Metadata = {
  title: "پارسا بابایی | Parsa Babaee",
  description: "وب‌سایت شخصی و حرفه‌ای پارسا بابایی.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
  <ThemeProvider>
    <SiteHeader />
    <SiteMain>{children}</SiteMain>
    <SiteFooter />
  </ThemeProvider>
</body>
    </html>
  );
}