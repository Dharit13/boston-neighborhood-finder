import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import { getUser } from "@/lib/supabase/server";
import UserMenu from "@/components/UserMenu";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Greater Boston — 44 Neighborhood Guides, MBTA & Local Living",
  description:
    "Explore all 44 Greater Boston neighborhoods: apartments, MBTA & Commuter Rail, gyms, groceries, farmers markets, museums, food halls, and theaters.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUser();
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") ?? "";
  const hideMenu = pathname === "/sign-in" || pathname === "/auth/callback";

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        {!hideMenu && <UserMenu email={user?.email ?? ""} />}
        {children}
      </body>
    </html>
  );
}
