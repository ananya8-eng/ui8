import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from '@shared/components/Sidebar/Sidebar';
import { getUserSession } from '@shared/lib/auth';
import { RoleProvider } from '@shared/context/RoleContext';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Revenue Intelligence Platform",
  description:
    "Enterprise revenue intelligence platform with coaching, call analytics, and sales enablement.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getUserSession();

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full font-sans bg-gray-50 text-gray-900">
        <RoleProvider session={session}>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
              {children}
            </div>
          </div>
        </RoleProvider>
      </body>
    </html>
  );
}
