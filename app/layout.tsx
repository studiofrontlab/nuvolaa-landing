import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home",
};

export default function RootLayout({
   children,
 }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html>
        <head>
            {/* eslint-disable-next-line @next/next/no-page-custom-font */}
            <link
                href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@100;200;300;400;500;600;700;800;900&display=block"
                rel="stylesheet"
            />
        </head>
        <body style={{ fontFamily: "Inter" }}>{children}</body>
        </html>
    );
}
