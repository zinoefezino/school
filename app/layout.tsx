import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import PreviewBranding from "@/components/PreviewBranding";

// Headings: Plus Jakarta Sans (variable) — friendly, confident display sans.
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

// Body/UI: Inter (variable) — clean, highly legible sans.
const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fairview Academy, Warri | Nursery, Primary & Secondary School",
  description:
    "Fairview Academy is a nursery, primary and secondary school in Warri, Delta State. See sample term fees, term dates and admissions steps, or chat with us on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.reveal .bar-fill{width:var(--bar-w,100%)!important}`}</style>
        </noscript>
        <PreviewBranding />
        {children}
      </body>
    </html>
  );
}
