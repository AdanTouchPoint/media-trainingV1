import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SimulationProvider } from "./context/SimulationContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crisis TouchPoint - Simulación",
  description: "Simulación de manejo de crisis empresarial",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <SimulationProvider>{children}</SimulationProvider>
      </body>
    </html>
  );
}
