import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartTeammates Mod - Advanced AI Bot Configuration",
  description: "Configure intelligent teammate bots with customizable damage, speed, and advanced AI logic by Skyline",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
