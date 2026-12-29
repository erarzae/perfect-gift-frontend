
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Perfect Gift International Schools | Ido-Ekiti",
    template: "%s | Perfect Gift International Schools",
  },
  description:
    "Perfect Gift International Schools provides a nurturing day school environment in Ido-Ekiti where young minds build confidence, character and the skills to thrive.",
  keywords: [
    "Perfect Gift International Schools",
    "School in Ido-Ekiti",
    "Nursery School",
    "Primary School",
    "Secondary School",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}
