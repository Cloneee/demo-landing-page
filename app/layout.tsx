"use client"

import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Demo Landing page</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
