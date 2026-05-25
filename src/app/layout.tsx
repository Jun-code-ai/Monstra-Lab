import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "MONSTRA LAB | Unleash The Monster",
  description:
    "Monstra Lab — A creative laboratory for bold minds. Experimental fashion that unleashes individuality. Break the rules. Create your own identity.",
  keywords: [
    "Monstra Lab",
    "streetwear",
    "experimental fashion",
    "bold fashion",
    "unleash the monster",
    "Japanese streetwear",
  ],
  openGraph: {
    title: "MONSTRA LAB | Unleash The Monster",
    description: "Experimental fashion for bold minds. Unleash your inner monster.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-black text-white antialiased font-[family-name:var(--font-filson)]">{children}</body>
    </html>
  );
}
