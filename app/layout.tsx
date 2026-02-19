import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohd Arshad Ansari — Full Stack Engineer",
  description:
    "Full Stack Software Engineer specializing in Next.js, React, Node.js, and AI-powered applications.",
  keywords: ["Full Stack Engineer", "React", "Next.js", "TypeScript", "Node.js"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
