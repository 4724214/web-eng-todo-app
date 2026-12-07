import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

type LayoutProps = { children: ReactNode };

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="ja">
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/todos">Todo</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
