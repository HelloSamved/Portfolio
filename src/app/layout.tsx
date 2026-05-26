import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samved Jain | AI Systems Developer & Full Stack Engineer",
  description:
    "Portfolio of Samved Jain — AI Systems Developer, Automation Engineer, Quantitative Workflow Builder, and Full Stack Engineer specializing in intelligent systems for real-world operational workflows.",
  keywords: [
    "AI Systems",
    "Full Stack Developer",
    "Quantitative Finance",
    "Workflow Automation",
    "Machine Learning",
    "Data Analytics",
    "Next.js",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Samved Jain" }],
  openGraph: {
    title: "Samved Jain | AI Systems Developer",
    description:
      "Building intelligent systems that automate real-world workflows.",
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
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
