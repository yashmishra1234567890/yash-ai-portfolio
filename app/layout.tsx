import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Mishra | AI Engineer",
  description:
    "Yash Mishra — AI Engineer building practical AI systems, RAG pipelines, and intelligent applications.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Yash Mishra | AI Engineer",
    description: "Building practical AI systems and intelligent applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
