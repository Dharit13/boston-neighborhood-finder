import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { getUser } from "@/lib/supabase/server";
import UserMenu from "@/components/UserMenu";
import SearchShortcut from "@/components/saved/SearchShortcut";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Greater Boston — City Guide, Neighborhoods & Local Living",
  description:
    "Explore 44 Greater Boston neighborhoods, plan museum visits and tours, find library passes and see the city through its public data.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUser();

  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        <SearchShortcut />
        <UserMenu email={user?.email ?? ""} guest={!user} />
        {children}
      </body>
    </html>
  );
}
