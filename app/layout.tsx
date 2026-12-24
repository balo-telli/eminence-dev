import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eminence Dev | Software Developer",
  description:
    "Software developer portfolio focused on fast, thoughtful digital products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
