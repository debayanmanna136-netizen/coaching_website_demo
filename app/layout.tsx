import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bamdev Das Coaching Classes | Computer Science & Programming",
  description: "Expert coaching for computer science and technical subjects from school to degree level. Building a strong foundation in programming, conceptual clarity, and practical skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
