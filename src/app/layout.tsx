import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dream Me Up an Insane Life",
  description: "Click the button and discover your wildest dream life",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
