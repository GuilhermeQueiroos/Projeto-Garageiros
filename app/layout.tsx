import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Imperador Motors | Catálogo de Elite",
  description: "Gestão de estoque de veículos de luxo.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <body
        style={{
          backgroundColor: "#fdfdfd",
          margin: 0,
        }}
      >
        <div className="page-container">{children}</div>

        <Toaster
          position="top-right"
          richColors
          expand
          toastOptions={{
            style: {
              borderRadius: "0px",
              fontFamily: "Segoe UI, sans-serif",
              textTransform: "uppercase",
              fontWeight: "900",
              fontStyle: "italic",
              border: "2px solid #000",
              padding: "15px",
            },
          }}
        />
      </body>
    </html>
  );
}
