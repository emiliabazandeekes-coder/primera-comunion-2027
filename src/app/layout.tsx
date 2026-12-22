import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Primera Comunión 2027",
  description: "Un encuentro con Jesús que quedará en el corazón.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
