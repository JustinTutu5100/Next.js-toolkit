import Navbar from "./components/Navbar";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Next.js AI Toolkit</title>
        <meta name="description" content="Beginner-friendly AI Toolkit" />

        <script src="https://cdn.tailwindcss.com"></script>
      </head>

      <body className="bg-gray-100 text-gray-900 min-h-screen">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}