import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Master Agentic AI | Build the Future of Intelligent Automation",
    description: "Learn how to design, orchestrate, and deploy agent-based AI systems that can think, decide, and act autonomously. Practical, builder-focused learning for the first limited cohort.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
