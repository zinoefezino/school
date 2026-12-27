import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import "./globals.css";
import PreviewBranding from "@/components/PreviewBranding";

// Headings: Fraunces (variable, optical sizing) — warm academic serif.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

// Body/UI: Public Sans (variable) — clean, highly legible sans.
const publicSans = Public_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-public-sans",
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
      className={`${fraunces.variable} ${publicSans.variable} h-full antialiased`}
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
