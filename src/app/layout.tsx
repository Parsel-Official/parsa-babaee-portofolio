import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "پارسا بابایی | Parsa Babaee",
  description: "وب‌سایت شخصی و حرفه‌ای پارسا بابایی.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
