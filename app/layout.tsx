import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Imperador Motors | Catálogo de Elite",
  description: "Gestão de estoque de veículos de luxo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        {/* A classe page-container centraliza tudo automaticamente */}
        <div className="page-container">{children}</div>
      </body>
    </html>
  );
}
