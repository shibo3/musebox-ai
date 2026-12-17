import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "MUSEBOX AI — AI image & video models in one place",
    template: "%s · MUSEBOX AI",
  },
  description:
    "MUSEBOX AI brings leading AI image and video generation models together in one simple workspace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {/* Layout shell: navbar/footer land here in the next step. */}
        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}
